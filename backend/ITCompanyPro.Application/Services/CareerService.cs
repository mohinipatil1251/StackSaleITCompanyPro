using ITCompanyPro.Application.DTOs;
using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;

namespace ITCompanyPro.Application.Services;

public class CareerService
{
    private readonly IJobRepository _repository;

    public CareerService(IJobRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<JobPostingDto>> GetActiveJobsAsync()
    {
        var jobs = await _repository.GetAllActiveAsync();
        return jobs.Select(ToDto);
    }

    public async Task<IEnumerable<JobPostingDto>> GetAllJobsAsync()
    {
        var jobs = await _repository.GetAllAsync();
        return jobs.Select(ToDto);
    }

    public async Task<JobPostingDto> CreateJobAsync(JobPostingDto dto)
    {
        var entity = new JobPosting
        {
            Title = dto.Title,
            Department = dto.Department,
            Location = dto.Location,
            Description = dto.Description,
            IsActive = dto.IsActive
        };

        var created = await _repository.AddAsync(entity);
        return ToDto(created);
    }

    public async Task<bool> UpdateJobAsync(int id, JobPostingDto dto)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing is null) return false;

        existing.Title = dto.Title;
        existing.Department = dto.Department;
        existing.Location = dto.Location;
        existing.Description = dto.Description;
        existing.IsActive = dto.IsActive;
        existing.UpdatedDate = DateTime.UtcNow;

        await _repository.UpdateAsync(existing);
        return true;
    }

    public Task<bool> DeleteJobAsync(int id) => _repository.DeleteAsync(id);

    public async Task<bool> ApplyAsync(JobApplicationDto dto)
    {
        var job = await _repository.GetByIdAsync(dto.JobPostingId);
        if (job is null || !job.IsActive) return false;

        var application = new JobApplication
        {
            JobPostingId = dto.JobPostingId,
            ApplicantName = dto.ApplicantName,
            Email = dto.Email,
            Phone = dto.Phone,
            ResumeUrl = dto.ResumeUrl
        };

        await _repository.AddApplicationAsync(application);
        return true;
    }

    public async Task<IEnumerable<object>> GetAllApplicationsAsync()
    {
        var applications = await _repository.GetAllApplicationsAsync();
        return applications.Select(a => new
        {
            a.Id,
            a.JobPostingId,
            JobTitle = a.JobPosting?.Title,
            a.ApplicantName,
            a.Email,
            a.Phone,
            a.ResumeUrl,
            a.AppliedDate
        });
    }

    private static JobPostingDto ToDto(JobPosting j) => new()
    {
        Id = j.Id,
        Title = j.Title,
        Department = j.Department,
        Location = j.Location,
        Description = j.Description,
        IsActive = j.IsActive
    };
}

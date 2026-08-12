using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;
using ITCompanyPro.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ITCompanyPro.Infrastructure.Repositories;

public class JobRepository : IJobRepository
{
    private readonly AppDbContext _context;

    public JobRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<JobPosting>> GetAllActiveAsync() =>
        await _context.JobPostings.AsNoTracking()
            .Where(j => j.IsActive)
            .ToListAsync();

    public async Task<IEnumerable<JobPosting>> GetAllAsync() =>
        await _context.JobPostings.AsNoTracking().ToListAsync();

    public Task<JobPosting?> GetByIdAsync(int id) =>
        _context.JobPostings.FirstOrDefaultAsync(j => j.Id == id);

    public async Task<JobPosting> AddAsync(JobPosting job)
    {
        _context.JobPostings.Add(job);
        await _context.SaveChangesAsync();
        return job;
    }

    public async Task UpdateAsync(JobPosting job)
    {
        _context.JobPostings.Update(job);
        await _context.SaveChangesAsync();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _context.JobPostings.FindAsync(id);
        if (entity is null) return false;

        _context.JobPostings.Remove(entity);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<JobApplication> AddApplicationAsync(JobApplication application)
    {
        _context.JobApplications.Add(application);
        await _context.SaveChangesAsync();
        return application;
    }

    public async Task<IEnumerable<JobApplication>> GetAllApplicationsAsync() =>
        await _context.JobApplications
            .Include(a => a.JobPosting)
            .AsNoTracking()
            .OrderByDescending(a => a.AppliedDate)
            .ToListAsync();
}

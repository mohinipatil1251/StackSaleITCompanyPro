using ITCompanyPro.Application.DTOs;
using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;

namespace ITCompanyPro.Application.Services;

public class PortfolioService
{
    private readonly IProjectRepository _repository;

    public PortfolioService(IProjectRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<ProjectDto>> GetAllAsync()
    {
        var items = await _repository.GetAllAsync();
        return items.Select(ToDto);
    }

    public async Task<ProjectDto?> GetByIdAsync(int id)
    {
        var item = await _repository.GetByIdAsync(id);
        return item is null ? null : ToDto(item);
    }

    public async Task<ProjectDto> CreateAsync(ProjectDto dto)
    {
        var entity = new PortfolioProject
        {
            Title = dto.Title,
            Description = dto.Description,
            ImageUrl = dto.ImageUrl,
            TechStack = dto.TechStack,
            ProjectUrl = dto.ProjectUrl
        };

        var created = await _repository.AddAsync(entity);
        return ToDto(created);
    }

    public async Task<bool> UpdateAsync(int id, ProjectDto dto)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing is null) return false;

        existing.Title = dto.Title;
        existing.Description = dto.Description;
        existing.ImageUrl = dto.ImageUrl;
        existing.TechStack = dto.TechStack;
        existing.ProjectUrl = dto.ProjectUrl;
        existing.UpdatedDate = DateTime.UtcNow;

        await _repository.UpdateAsync(existing);
        return true;
    }

    public Task<bool> DeleteAsync(int id) => _repository.DeleteAsync(id);

    private static ProjectDto ToDto(PortfolioProject p) => new()
    {
        Id = p.Id,
        Title = p.Title,
        Description = p.Description,
        ImageUrl = p.ImageUrl,
        TechStack = p.TechStack,
        ProjectUrl = p.ProjectUrl
    };
}

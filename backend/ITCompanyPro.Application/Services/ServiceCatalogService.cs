using ITCompanyPro.Application.DTOs;
using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;

namespace ITCompanyPro.Application.Services;

public class ServiceCatalogService
{
    private readonly IServiceRepository _repository;

    public ServiceCatalogService(IServiceRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<ServiceDto>> GetAllAsync()
    {
        var items = await _repository.GetAllAsync();
        return items
            .OrderBy(s => s.DisplayOrder)
            .Select(ToDto);
    }

    public async Task<ServiceDto?> GetByIdAsync(int id)
    {
        var item = await _repository.GetByIdAsync(id);
        return item is null ? null : ToDto(item);
    }

    public async Task<ServiceDto> CreateAsync(ServiceDto dto)
    {
        var entity = new ServiceItem
        {
            Title = dto.Title,
            Description = dto.Description,
            IconName = dto.IconName,
            DisplayOrder = dto.DisplayOrder
        };

        var created = await _repository.AddAsync(entity);
        return ToDto(created);
    }

    public async Task<bool> UpdateAsync(int id, ServiceDto dto)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing is null) return false;

        existing.Title = dto.Title;
        existing.Description = dto.Description;
        existing.IconName = dto.IconName;
        existing.DisplayOrder = dto.DisplayOrder;
        existing.UpdatedDate = DateTime.UtcNow;

        await _repository.UpdateAsync(existing);
        return true;
    }

    public Task<bool> DeleteAsync(int id) => _repository.DeleteAsync(id);

    private static ServiceDto ToDto(ServiceItem s) => new()
    {
        Id = s.Id,
        Title = s.Title,
        Description = s.Description,
        IconName = s.IconName,
        DisplayOrder = s.DisplayOrder
    };
}

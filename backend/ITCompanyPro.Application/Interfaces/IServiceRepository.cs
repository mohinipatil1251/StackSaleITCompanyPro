using ITCompanyPro.Domain.Entities;

namespace ITCompanyPro.Application.Interfaces;

public interface IServiceRepository
{
    Task<IEnumerable<ServiceItem>> GetAllAsync();
    Task<ServiceItem?> GetByIdAsync(int id);
    Task<ServiceItem> AddAsync(ServiceItem item);
    Task UpdateAsync(ServiceItem item);
    Task<bool> DeleteAsync(int id);
}

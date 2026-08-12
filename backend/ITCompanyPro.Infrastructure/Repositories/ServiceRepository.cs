using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;
using ITCompanyPro.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ITCompanyPro.Infrastructure.Repositories;

public class ServiceRepository : IServiceRepository
{
    private readonly AppDbContext _context;

    public ServiceRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<ServiceItem>> GetAllAsync() =>
        await _context.ServiceItems.AsNoTracking().ToListAsync();

    public Task<ServiceItem?> GetByIdAsync(int id) =>
        _context.ServiceItems.FirstOrDefaultAsync(s => s.Id == id);

    public async Task<ServiceItem> AddAsync(ServiceItem item)
    {
        _context.ServiceItems.Add(item);
        await _context.SaveChangesAsync();
        return item;
    }

    public async Task UpdateAsync(ServiceItem item)
    {
        _context.ServiceItems.Update(item);
        await _context.SaveChangesAsync();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _context.ServiceItems.FindAsync(id);
        if (entity is null) return false;

        _context.ServiceItems.Remove(entity);
        await _context.SaveChangesAsync();
        return true;
    }
}

using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;
using ITCompanyPro.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ITCompanyPro.Infrastructure.Repositories;

public class ProjectRepository : IProjectRepository
{
    private readonly AppDbContext _context;

    public ProjectRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<PortfolioProject>> GetAllAsync() =>
        await _context.PortfolioProjects.AsNoTracking().ToListAsync();

    public Task<PortfolioProject?> GetByIdAsync(int id) =>
        _context.PortfolioProjects.FirstOrDefaultAsync(p => p.Id == id);

    public async Task<PortfolioProject> AddAsync(PortfolioProject project)
    {
        _context.PortfolioProjects.Add(project);
        await _context.SaveChangesAsync();
        return project;
    }

    public async Task UpdateAsync(PortfolioProject project)
    {
        _context.PortfolioProjects.Update(project);
        await _context.SaveChangesAsync();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _context.PortfolioProjects.FindAsync(id);
        if (entity is null) return false;

        _context.PortfolioProjects.Remove(entity);
        await _context.SaveChangesAsync();
        return true;
    }
}

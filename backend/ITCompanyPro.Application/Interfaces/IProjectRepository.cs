using StackSale.Domain.Entities;

namespace StackSale.Application.Interfaces;

public interface IProjectRepository
{
    Task<IEnumerable<PortfolioProject>> GetAllAsync();
    Task<PortfolioProject?> GetByIdAsync(int id);
    Task<PortfolioProject> AddAsync(PortfolioProject project);
    Task UpdateAsync(PortfolioProject project);
    Task<bool> DeleteAsync(int id);
}

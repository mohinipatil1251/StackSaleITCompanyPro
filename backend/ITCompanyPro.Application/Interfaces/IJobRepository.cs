using StackSale.Domain.Entities;

namespace StackSale.Application.Interfaces;

public interface IJobRepository
{
    Task<IEnumerable<JobPosting>> GetAllActiveAsync();
    Task<IEnumerable<JobPosting>> GetAllAsync();
    Task<JobPosting?> GetByIdAsync(int id);
    Task<JobPosting> AddAsync(JobPosting job);
    Task UpdateAsync(JobPosting job);
    Task<bool> DeleteAsync(int id);

    Task<JobApplication> AddApplicationAsync(JobApplication application);
    Task<IEnumerable<JobApplication>> GetAllApplicationsAsync();
}

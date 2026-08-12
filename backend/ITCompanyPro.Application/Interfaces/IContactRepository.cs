using ITCompanyPro.Domain.Entities;

namespace ITCompanyPro.Application.Interfaces;

public interface IContactRepository
{
    Task<ContactMessage> AddAsync(ContactMessage message);
    Task<IEnumerable<ContactMessage>> GetAllAsync();
}

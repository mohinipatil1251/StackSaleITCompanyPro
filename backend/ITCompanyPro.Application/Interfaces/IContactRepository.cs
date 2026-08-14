using StackSale.Domain.Entities;

namespace StackSale.Application.Interfaces;

public interface IContactRepository
{
    Task<ContactMessage> AddAsync(ContactMessage message);
    Task<IEnumerable<ContactMessage>> GetAllAsync();
}

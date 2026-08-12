using ITCompanyPro.Application.Interfaces;
using ITCompanyPro.Domain.Entities;
using ITCompanyPro.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ITCompanyPro.Infrastructure.Repositories;

public class ContactRepository : IContactRepository
{
    private readonly AppDbContext _context;

    public ContactRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<ContactMessage> AddAsync(ContactMessage message)
    {
        _context.ContactMessages.Add(message);
        await _context.SaveChangesAsync();
        return message;
    }

    public async Task<IEnumerable<ContactMessage>> GetAllAsync() =>
        await _context.ContactMessages.AsNoTracking()
            .OrderByDescending(m => m.SubmittedDate)
            .ToListAsync();
}

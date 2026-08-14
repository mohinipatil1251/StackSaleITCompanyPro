using StackSale.Application.DTOs;
using StackSale.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace StackSale.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly ContactService _service;

    public ContactController(ContactService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Submit(
        [FromBody] ContactMessageDto dto)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        try
        {
            await _service.SubmitAsync(dto);

            return Ok(new
            {
                message = "Thank you — your message has been received."
            });
        }
        catch
        {
            return StatusCode(500, new
            {
                message = "Unable to send your message. Please try again later."
            });
        }
    }
}
using ITCompanyPro.Application.DTOs;
using ITCompanyPro.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ITCompanyPro.Api.Controllers;

[ApiController]
[Route("api/jobs")]
public class CareersController : ControllerBase
{
    private readonly CareerService _service;

    public CareersController(CareerService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetActiveJobs() => Ok(await _service.GetActiveJobsAsync());

    [HttpGet("all")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAllJobs() => Ok(await _service.GetAllJobsAsync());

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] JobPostingDto dto)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var created = await _service.CreateJobAsync(dto);
        return Ok(created);
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] JobPostingDto dto)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var updated = await _service.UpdateJobAsync(id, dto);
        return updated ? NoContent() : NotFound();
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteJobAsync(id);
        return deleted ? NoContent() : NotFound();
    }

    [HttpPost("{id:int}/apply")]
    public async Task<IActionResult> Apply(int id, [FromBody] JobApplicationDto dto)
    {
        if (id != dto.JobPostingId) return BadRequest(new { message = "Job id mismatch." });
        if (!ModelState.IsValid) return ValidationProblem(ModelState);

        var success = await _service.ApplyAsync(dto);
        if (!success) return NotFound(new { message = "Job posting not found or no longer active." });

        return Ok(new { message = "Application submitted successfully." });
    }

    [HttpGet("applications")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetApplications() => Ok(await _service.GetAllApplicationsAsync());
}

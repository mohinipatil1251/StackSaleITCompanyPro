using System.ComponentModel.DataAnnotations;

namespace ITCompanyPro.Application.DTOs;

public class JobPostingDto
{
    public int Id { get; set; }

    [Required, MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Department { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Location { get; set; } = string.Empty;

    [Required]
    public string Description { get; set; } = string.Empty;

    public bool IsActive { get; set; } = true;
}

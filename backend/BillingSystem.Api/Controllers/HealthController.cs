using BillingSystem.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace BillingSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class HealthController : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(HealthResponse), StatusCodes.Status200OK)]
    public ActionResult<HealthResponse> Get()
    {
        return Ok(new HealthResponse
        {
            Status = "Healthy",
            Service = "BillingSystem.Api"
        });
    }
}

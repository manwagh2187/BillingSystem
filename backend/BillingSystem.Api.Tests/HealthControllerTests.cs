using BillingSystem.Api.Controllers;
using Microsoft.AspNetCore.Mvc;
using Xunit;

namespace BillingSystem.Api.Tests;

public class HealthControllerTests
{
    [Fact]
    public void Get_ReturnsHealthyResponse()
    {
        var controller = new HealthController();

        var result = controller.Get();

        var okResult = Assert.IsType<OkObjectResult>(result.Result);
        var response = Assert.IsType<BillingSystem.Api.Models.HealthResponse>(okResult.Value);

        Assert.Equal("Healthy", response.Status);
        Assert.Equal("BillingSystem.Api", response.Service);
    }
}

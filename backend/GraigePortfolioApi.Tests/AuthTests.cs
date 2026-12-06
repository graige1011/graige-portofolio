using System.Net;
using System.Net.Http.Json;
using GraigePortfolioApi.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace GraigePortfolioApi.Tests;

public class AuthTests
{
    [Fact]
    public async Task Register_NewUser_ReturnsOk()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        var user = new
        {
            email = "testuser@example.com",
            password = "Test123!"
        };

        // Act
        var response =
            await client.PostAsJsonAsync("/api/Auth/register", user);

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task Login_ValidUser_ReturnsOk()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient();

        var user = new
        {
            email = "loginuser@example.com",
            password = "Test123!"
        };

        await client.PostAsJsonAsync("/api/Auth/register", user);

        // Act
        var response =
            await client.PostAsJsonAsync("/api/Auth/login", user);

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }
    [Fact]
public async Task Editor_PostProject_ReturnsCreated()
{
    // Arrange
    await using var factory = new TestWebApplicationFactory();

    var client = factory.CreateClient(
        new Microsoft.AspNetCore.Mvc.Testing.WebApplicationFactoryClientOptions
        {
            HandleCookies = true
        });

    var userData = new
    {
        email = "editoruser@example.com",
        password = "Test123!"
    };

    // Register user as Gast
    await client.PostAsJsonAsync("/api/Auth/register", userData);

    // Give user Editor role directly in test database
    using (var scope = factory.Services.CreateScope())
    {
        var userManager =
            scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();

        var user =
            await userManager.FindByEmailAsync(userData.email);

        Assert.NotNull(user);

        await userManager.AddToRoleAsync(user!, "Editor");
    }

    // Login AFTER role change
    await client.PostAsJsonAsync("/api/Auth/login", userData);

    var project = new
    {
        title = "Editor Project",
        description = "Created by Editor",
        category = "Test",
        gitHubUrl = "https://github.com/test/editor",
        date = DateTime.Now
    };

    // Act
    var response =
        await client.PostAsJsonAsync("/api/Projects", project);

    // Assert
    Assert.Equal(HttpStatusCode.Created, response.StatusCode);
}
[Fact]
public async Task Admin_PostBlogpost_ReturnsCreated()
{
    // Arrange
    await using var factory = new TestWebApplicationFactory();

    var client = factory.CreateClient(
        new Microsoft.AspNetCore.Mvc.Testing.WebApplicationFactoryClientOptions
        {
            HandleCookies = true
        });

    var userData = new
    {
        email = "adminuser@example.com",
        password = "Test123!"
    };

    await client.PostAsJsonAsync("/api/Auth/register", userData);

    using (var scope = factory.Services.CreateScope())
    {
        var userManager =
            scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();

        var user =
            await userManager.FindByEmailAsync(userData.email);

        Assert.NotNull(user);

        await userManager.AddToRoleAsync(user!, "Admin");
    }

    await client.PostAsJsonAsync("/api/Auth/login", userData);

    var blogpost = new
    {
        title = "Admin Blogpost",
        content = "Created by Admin",
        publicationDate = DateTime.Now
    };

    // Act
    var response =
        await client.PostAsJsonAsync("/api/Blogposts", blogpost);

    // Assert
    Assert.Equal(HttpStatusCode.Created, response.StatusCode);
}
    [Fact]
    public async Task Gast_PostProject_ReturnsForbidden()
    {
        // Arrange
        await using var factory = new TestWebApplicationFactory();
        var client = factory.CreateClient(
            new Microsoft.AspNetCore.Mvc.Testing.WebApplicationFactoryClientOptions
            {
                HandleCookies = true
            });

        var user = new
        {
            email = "guestuser@example.com",
            password = "Test123!"
        };

        await client.PostAsJsonAsync("/api/Auth/register", user);
        await client.PostAsJsonAsync("/api/Auth/login", user);

        var project = new
        {
            title = "Guest Project",
            description = "Should not be allowed",
            category = "Test",
            gitHubUrl = "https://github.com/test",
            date = DateTime.Now
        };

        // Act
        var response =
            await client.PostAsJsonAsync("/api/Projects", project);

        // Assert
        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }
}
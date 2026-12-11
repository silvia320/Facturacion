using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Facturacion.Application.Abstractions;
using Facturacion.Application.Dtos;

namespace Facturacion.Controllers;

[ApiController]
[Authorize]
[Route("api/tipo-identificacion")]
[Produces("application/json")]
public partial class TipoIdentificacionsController : ControllerBase
{
    private readonly ITipoIdentificacionService _service;

    public TipoIdentificacionsController(ITipoIdentificacionService service) => _service = service;

    
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<TipoIdentificacionDto>>> GetAll(CancellationToken ct = default)
        => Ok(await _service.SearchAsync(ct));

    
    [HttpGet("lookup")]
    public async Task<ActionResult<IReadOnlyList<LookupItem>>> Lookup(CancellationToken ct = default)
        => Ok(await _service.LookupAsync(ct));

    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TipoIdentificacionDto>> GetById(int id, CancellationToken ct = default)
    {
        var item = await _service.GetByIdAsync(id, ct);
        if (item is null) return NotFound();
        return item;
    }

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<TipoIdentificacionDto>> Create(TipoIdentificacionDto dto, CancellationToken ct = default)
    {
        var created = await _service.CreateAsync(dto, ct);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<TipoIdentificacionDto>> Update(int id, TipoIdentificacionDto dto, CancellationToken ct = default)
    {
        var updated = await _service.UpdateAsync(id, dto, ct);
        if (updated is null) return NotFound();
        return updated;
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Delete(int id, CancellationToken ct = default)
        => await _service.DeleteAsync(id, ct) ? NoContent() : NotFound();
}
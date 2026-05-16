package com.almoxarifado.controller;

import com.almoxarifado.dto.ItemRequestDTO;
import com.almoxarifado.dto.ItemResponseDTO;
import com.almoxarifado.service.ItemService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/itens")
@CrossOrigin(origins = "http://localhost:5173")
public class ItemController {

    @Autowired
    private ItemService itemService;

    @GetMapping
    public ResponseEntity<List<ItemResponseDTO>> listarTodos() {
        List<ItemResponseDTO> itens = itemService.listarTodos();
        return ResponseEntity.ok(itens);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ItemResponseDTO> buscarPorId(@PathVariable Long id) {
        ItemResponseDTO item = itemService.buscarPorId(id);
        return ResponseEntity.ok(item);
    }

    @PostMapping
    public ResponseEntity<ItemResponseDTO> cadastrar(@Valid @RequestBody ItemRequestDTO dto) {
        ItemResponseDTO item = itemService.cadastrar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(item);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ItemResponseDTO> atualizar(@PathVariable Long id, @Valid @RequestBody ItemRequestDTO dto) {
        ItemResponseDTO item = itemService.atualizar(id, dto);
        return ResponseEntity.ok(item);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        itemService.deletar(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/alerta/abaixo-do-minimo")
    public ResponseEntity<List<ItemResponseDTO>> listarAbaixoDoMinimo() {
        List<ItemResponseDTO> itens = itemService.listarAbaixoDoMinimo();
        return ResponseEntity.ok(itens);
    }

    @PatchMapping("/{id}/quantidade")
    public ResponseEntity<ItemResponseDTO> atualizarQuantidade(
            @PathVariable Long id,
            @RequestBody Map<String, Integer> body) {
        Integer novaQuantidade = body.get("quantidadeEstoque");
        ItemResponseDTO item = itemService.atualizarQuantidade(id, novaQuantidade);
        return ResponseEntity.ok(item);
    }
}
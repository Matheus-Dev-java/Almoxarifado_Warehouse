package com.almoxarifado.service;

import com.almoxarifado.dto.ItemRequestDTO;
import com.almoxarifado.dto.ItemResponseDTO;
import com.almoxarifado.model.Item;
import com.almoxarifado.repository.ItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ItemService {

    @Autowired
    private ItemRepository itemRepository;

    public List<ItemResponseDTO> listarTodos() {
        return itemRepository.findAll()
                .stream()
                .map(ItemResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public ItemResponseDTO buscarPorId(Long id) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item nao encontrado com id: " + id));
        return ItemResponseDTO.fromEntity(item);
    }

    public ItemResponseDTO cadastrar(ItemRequestDTO dto) {
        Item item = new Item();
        item.setNome(dto.getNome());
        item.setCategoria(dto.getCategoria());
        item.setQuantidadeEstoque(dto.getQuantidadeEstoque());
        item.setQuantidadeMinima(dto.getQuantidadeMinima());
        item.setUnidadeMedida(dto.getUnidadeMedida());
        Item salvo = itemRepository.save(item);
        return ItemResponseDTO.fromEntity(salvo);
    }

    public ItemResponseDTO atualizar(Long id, ItemRequestDTO dto) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item nao encontrado com id: " + id));
        item.setNome(dto.getNome());
        item.setCategoria(dto.getCategoria());
        item.setQuantidadeEstoque(dto.getQuantidadeEstoque());
        item.setQuantidadeMinima(dto.getQuantidadeMinima());
        item.setUnidadeMedida(dto.getUnidadeMedida());
        Item salvo = itemRepository.save(item);
        return ItemResponseDTO.fromEntity(salvo);
    }

    public void deletar(Long id) {
        if (!itemRepository.existsById(id)) {
            throw new RuntimeException("Item nao encontrado com id: " + id);
        }
        itemRepository.deleteById(id);
    }

    public List<ItemResponseDTO> listarAbaixoDoMinimo() {
        return itemRepository.findItensAbaixoDoMinimo()
                .stream()
                .map(ItemResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public ItemResponseDTO atualizarQuantidade(Long id, Integer novaQuantidade) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item nao encontrado com id: " + id));
        item.setQuantidadeEstoque(novaQuantidade);
        Item salvo = itemRepository.save(item);
        return ItemResponseDTO.fromEntity(salvo);
    }
}
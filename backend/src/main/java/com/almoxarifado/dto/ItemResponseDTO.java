package com.almoxarifado.dto;

import com.almoxarifado.model.Item;

public class ItemResponseDTO {

    private Long id;
    private String nome;
    private String categoria;
    private Integer quantidadeEstoque;
    private Integer quantidadeMinima;
    private String unidadeMedida;
    private boolean abaixoDoMinimo;

    public static ItemResponseDTO fromEntity(Item item) {
        ItemResponseDTO dto = new ItemResponseDTO();
        dto.id = item.getId();
        dto.nome = item.getNome();
        dto.categoria = item.getCategoria();
        dto.quantidadeEstoque = item.getQuantidadeEstoque();
        dto.quantidadeMinima = item.getQuantidadeMinima();
        dto.unidadeMedida = item.getUnidadeMedida();
        dto.abaixoDoMinimo = item.getQuantidadeEstoque() < item.getQuantidadeMinima();
        return dto;
    }

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getCategoria() {
        return categoria;
    }

    public Integer getQuantidadeEstoque() {
        return quantidadeEstoque;
    }

    public Integer getQuantidadeMinima() {
        return quantidadeMinima;
    }

    public String getUnidadeMedida() {
        return unidadeMedida;
    }

    public boolean isAbaixoDoMinimo() {
        return abaixoDoMinimo;
    }
}
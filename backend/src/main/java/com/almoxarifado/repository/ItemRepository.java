package com.almoxarifado.repository;

import com.almoxarifado.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {

    @Query("SELECT i FROM Item i WHERE i.quantidadeEstoque < i.quantidadeMinima")
    List<Item> findItensAbaixoDoMinimo();
}
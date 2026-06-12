package com.beautyflow.repository;

import com.beautyflow.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {
    List<Usuario> findByPerfil(Usuario.Perfil perfil);
    List<Usuario> findAllByOrderByNomeAsc();
}

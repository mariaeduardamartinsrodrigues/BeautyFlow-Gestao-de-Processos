<?php

require_once("conexao.php");

$sql = "SELECT * FROM cliente";

$resultado = $conexao->query($sql);

if(!$resultado){

    die("Erro SQL: " . $conexao->error);

}

if($resultado->num_rows == 0){

    echo "Nenhum cliente encontrado.";

} else {

    while($linha = $resultado->fetch_assoc()){

        echo $linha['nome_completo'];
        echo "<br>";

    }

}
?>
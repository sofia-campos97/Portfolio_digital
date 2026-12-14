<?php
// Ligação à base de dados MySQL
$servidor = "localhost";
$utilizador = "root";
$password = "Ayuniji97"; // Se tiveres password no teu MySQL, coloca aqui
$basedados = "loja_online";

$conn = new mysqli($servidor, $utilizador, $password, $basedados);
$conn->set_charset("utf8mb4");

if ($conn->connect_error) {
    die("Erro na ligação à base de dados: " . $conn->connect_error);
}

// Consulta os produtos e as respetivas categorias
$sql = "SELECT p.id_produto, p.nome_produto, p.descricao, p.preco, p.stock, c.nome_categoria 
        FROM produtos p 
        INNER JOIN categorias c ON p.id_categoria = c.id_categoria 
        ORDER BY p.id_produto ASC";
$resultado = $conn->query($sql);
?>

<!DOCTYPE html>
<html lang="pt-PT">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestão de Produtos - Loja Online</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="../css/index.css">
</head>
<body>
    <header>
        <img class="mini-logo rounded-circle" src="../images/mini_logo.png" alt="Mini Logo">
        <h1 class="title">Loja Online - Gestão de Produtos</h1>
    </header>

    <main class="container my-5">
        <a href="../index.html" class="btn btn-dark mb-4">← Voltar ao Portfólio</a>
        
        <div class="table-responsive bg-white p-4 rounded shadow">
            <h2 class="subtitle mb-4">Inventário da Base de Dados (MySQL)</h2>
            <table class="table table-striped table-hover align-middle">
                <thead class="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Produto</th>
                        <th>Categoria</th>
                        <th>Descrição</th>
                        <th>Preço</th>
                        <th>Stock</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while($produto = $resultado->fetch_assoc()): ?>
                        <tr>
                            <td><?php echo $produto['id_produto']; ?></td>
                            <td><strong><?php echo $produto['nome_produto']; ?></strong></td>
                            <td><span class="badge bg-secondary"><?php echo $produto['nome_categoria']; ?></span></td>
                            <td><?php echo $produto['descricao'] ? $produto['descricao'] : '<em>Sem descrição</em>'; ?></td>
                            <td><?php echo number_format($produto['preco'], 2, ',', ' '); ?> €</td>
                            <td><?php echo $produto['stock']; ?> un.</td>
                        </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>
    </main>
</body>
</html>
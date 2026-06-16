// Aguarda o carregamento do documento
document.addEventListener('DOMContentLoaded', () => {
    
    const selectCesta = document.getElementById('cesta');
    const precoTotalDisplay = document.getElementById('preco-total');
    const btnWhatsapp = document.getElementById('btn-whatsapp');

    // Função para atualizar o preço exibido na tela
    function atualizarPreco() {
        const opcaoSelecionada = selectCesta.options[selectCesta.selectedIndex];
        const preco = opcaoSelecionada.getAttribute('data-preco');
        precoTotalDisplay.textContent = `R$ ${preco},00`;
    }

    // Escuta quando o usuário muda a opção no campo de seleção (Select)
    selectCesta.addEventListener('change', atualizarPreco);

    // Função para direcionar para o WhatsApp com uma mensagem pronta
    btnWhatsapp.addEventListener('click', () => {
        const opcaoSelecionada = selectCesta.options[selectCesta.selectedIndex];
        const nomeCesta = opcaoSelecionada.text;
        
        // Mensagem que será enviada
        const textoMensagem = `Olá Sítio Raízes! Gostaria de encomendar a seguinte cesta: ${nomeCesta}. Como funciona a entrega?`;
        
        // Codifica o texto para o formato de URL do WhatsApp
        const textoCodificado = encodeURIComponent(textoMensagem);
        
        // Número de telefone simulado (substitua pelo seu número real com DDD, ex: 5541999999999)
        const numeroTelefone = "5500000000000"; 
        
        // Abre o WhatsApp em uma nova aba
        window.open(`https://wa.me/${numeroTelefone}?text=${textoCodificado}`, '_blank');
    });
});
document.addEventListener('DOMContentLoaded', () => {
  const fields = {
    nome: document.getElementById('nome'),
    email: document.getElementById('email'),
    cep: document.getElementById('cep'),
    logradouro: document.getElementById('logradouro'),
    numero: document.getElementById('numero'),
    bairro: document.getElementById('bairro'),
    cidade: document.getElementById('cidade'),
    estado: document.getElementById('estado'),
    status: document.getElementById('status'),
    salvarBtn: document.getElementById('salvar')
  };

  // Buscar CEP na API ViaCEP 

  fields.cep.addEventListener('blur', () => {
    const cep = fields.cep.value.replace(/\D/g, ''); // mantém só números
    if (cep.length === 8) {
      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
          if (!data.erro) {
            fields.logradouro.value = data.logradouro || "";
            fields.bairro.value = data.bairro || "";
            fields.cidade.value = data.localidade || "";
            fields.estado.value = data.uf || "";
          } else {
            alert("CEP não encontrado!");
          }
        })
        .catch(() => alert("Erro ao consultar o CEP!"));
    }
  });

  // Botão para Salvar 

  fields.salvarBtn.addEventListener('click', (event) => {
    event.preventDefault(); // impede o form de recarregar a página

    const dados = {
      nome: fields.nome.value,
      email: fields.email.value,
      cep: fields.cep.value,
      logradouro: fields.logradouro.value,
      numero: fields.numero.value,
      bairro: fields.bairro.value,
      cidade: fields.cidade.value,
      estado: fields.estado.value,
      status: fields.status.value
    };

    localStorage.setItem("formDados", JSON.stringify(dados));
    alert("Dados salvos com sucesso!");
  });

  // Restaurar 
  
  const dadosSalvos = localStorage.getItem("formDados");
  if (dadosSalvos) {
    const dados = JSON.parse(dadosSalvos);
    fields.nome.value = dados.nome || "";
    fields.email.value = dados.email || "";
    fields.cep.value = dados.cep || "";
    fields.logradouro.value = dados.logradouro || "";
    fields.numero.value = dados.numero || "";
    fields.bairro.value = dados.bairro || "";
    fields.cidade.value = dados.cidade || "";
    fields.estado.value = dados.estado || "";
    fields.status.value = dados.status || "";
  }
});

const apiUrl = 'http://localhost:3001/api/auth/setup';

async function createAdmin() {
  const adminData = {
    name: 'Admin Âmbar',
    email: 'admin@ambar.com',
    password: '123'
  };

  try {
    console.log('Criando usuário administrador...');
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(adminData)
    });

    const data = await response.json();

    if (response.ok) {
      console.log('✅ Administrador criado com sucesso!');
      console.log(`Email: ${adminData.email}`);
      console.log(`Senha: ${adminData.password}`);
      console.log('\nVocê já pode acessar http://localhost:3000/login');
    } else {
      console.error('❌ Falha ao criar administrador:', data.error || data);
    }
  } catch (error) {
    console.error('❌ Erro de conexão. O backend está rodando?', error.message);
  }
}

createAdmin();

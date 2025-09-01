// Script de teste simples para a API
// Execute com: node test-api.js

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Testando API de Autenticação e CRUD...\n');

  try {
    // Teste 1: Health check
    console.log('1️⃣ Testando health check...');
    const healthResponse = await fetch(`${BASE_URL}/`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
    console.log('');

    // Teste 2: Registrar usuário
    console.log('2️⃣ Testando registro de usuário...');
    const registerResponse = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Usuário Teste',
        email: `teste${Date.now()}@email.com`,
        password: '123456'
      })
    });
    
    if (registerResponse.ok) {
      const registerData = await registerResponse.json();
      console.log('✅ Usuário registrado:', registerData.user.name);
      
      const accessToken = registerData.accessToken;
      const refreshToken = registerData.refreshToken;
      
      // Teste 3: Buscar dados do usuário
      console.log('3️⃣ Testando busca de dados do usuário...');
      const meResponse = await fetch(`${BASE_URL}/auth/me`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      
      if (meResponse.ok) {
        const meData = await meResponse.json();
        console.log('✅ Dados do usuário:', meData.name);
      } else {
        console.log('❌ Erro ao buscar dados do usuário');
      }
      console.log('');

      // Teste 4: Criar todo
      console.log('4️⃣ Testando criação de todo...');
      const todoResponse = await fetch(`${BASE_URL}/todos`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          title: 'Teste de API',
          done: false
        })
      });
      
      if (todoResponse.ok) {
        const todoData = await todoResponse.json();
        console.log('✅ Todo criado:', todoData.title);
        const todoId = todoData.id;
        
        // Teste 5: Listar todos
        console.log('5️⃣ Testando listagem de todos...');
        const listResponse = await fetch(`${BASE_URL}/todos`, {
          headers: { 'Authorization': `Bearer ${accessToken}` }
        });
        
        if (listResponse.ok) {
          const listData = await listResponse.json();
          console.log(`✅ ${listData.length} todo(s) encontrado(s)`);
        }
        console.log('');

        // Teste 6: Atualizar todo
        console.log('6️⃣ Testando atualização de todo...');
        const updateResponse = await fetch(`${BASE_URL}/todos/${todoId}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            title: 'Teste de API - Atualizado',
            done: true
          })
        });
        
        if (updateResponse.ok) {
          const updateData = await updateResponse.json();
          console.log('✅ Todo atualizado:', updateData.title, '- Done:', updateData.done);
        }
        console.log('');

        // Teste 7: Deletar todo
        console.log('7️⃣ Testando deleção de todo...');
        const deleteResponse = await fetch(`${BASE_URL}/todos/${todoId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${accessToken}` }
        });
        
        if (deleteResponse.ok) {
          const deleteData = await deleteResponse.json();
          console.log('✅ Todo deletado:', deleteData.message);
        }
        console.log('');

      } else {
        console.log('❌ Erro ao criar todo');
      }

      // Teste 8: Refresh token
      console.log('8️⃣ Testando refresh de token...');
      const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken })
      });
      
      if (refreshResponse.ok) {
        const refreshData = await refreshResponse.json();
        console.log('✅ Tokens renovados com sucesso');
      } else {
        console.log('❌ Erro ao renovar tokens');
      }

    } else {
      console.log('❌ Erro ao registrar usuário');
    }

  } catch (error) {
    console.error('❌ Erro durante os testes:', error.message);
  }

  console.log('\n🎉 Testes concluídos!');
}

// Executar testes se o servidor estiver rodando
testAPI().catch(console.error);

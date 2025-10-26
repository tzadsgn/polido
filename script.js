// script.js — lógica de senha (client-side)
// ATENÇÃO: este método é apenas para experiência/UX. Não use para proteção real.
// Se precisar de autenticação segura, migre para validação no servidor.

(function(){
  // --- CONFIGURAÇÃO: altere as senhas aqui antes de subir ao GitHub ---
  // Você pode adicionar quantas senhas quiser (strings). Lembre-se: client-side => visível.
  const PASSWORDS = ["decifre", "misterio"]; // ex.: ["decifre","misterio"]
  const MAX_TRIES = 5;      // tentativas antes do cooldown
  const COOLDOWN_MS = 30_000; // 30 segundos de bloqueio após MAX_TRIES

  // --- elementos
  const input = document.getElementById('senha');
  const enterBtn = document.getElementById('enterBtn');
  const toggleBtn = document.getElementById('toggle');
  const feedback = document.getElementById('feedback');

  let tries = 0;
  let lockedUntil = 0;

  // Accessibility: permitir Enter para submeter
  input.addEventListener('keydown', function(e){
    if(e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  });

  enterBtn.addEventListener('click', submit);

  toggleBtn.addEventListener('click', () => {
    input.type = input.type === 'password' ? 'text' : 'password';
    toggleBtn.textContent = input.type === 'password' ? '👁️' : '🙈';
    input.focus();
  });

  // manter desbloqueio entre reloads (opcional)
  if(localStorage.getItem('enigma_unlocked') === '1'){
    window.location.href = 'next.html';
  }

  function submit(){
    const now = Date.now();
    if(now < lockedUntil){
      const s = Math.ceil((lockedUntil - now)/1000);
      feedback.textContent = `Bloqueado. Tente novamente em ${s}s`;
      return;
    }

    const val = (input.value || '').trim();
    if(!val){
      flash('Digite a senha', true);
      return;
    }

    // verificação simples (case-insensitive)
    const ok = PASSWORDS.some(p => p.toLowerCase() === val.toLowerCase());
    if(ok){
      success();
    } else {
      tries++;
      if(tries >= MAX_TRIES){
        lockedUntil = Date.now() + COOLDOWN_MS;
        feedback.textContent = `Muitas tentativas. Bloqueado por ${COOLDOWN_MS/1000}s`;
        tries = 0;
      } else {
        flash(`Senha incorreta (${tries}/${MAX_TRIES})`, true);
      }
    }
  }

  function success(){
    feedback.textContent = 'Senha correta — redirecionando…';
    // marca local para manter desbloqueado por 1h
    localStorage.setItem('enigma_unlocked','1');
    setTimeout(()=> window.location.href = 'next.html', 700);
  }

  function flash(msg, isError){
    feedback.textContent = msg;
    feedback.style.color = isError ? '#ff8c8c' : '#b7ffdf';
    setTimeout(()=> {
      feedback.textContent = '';
      feedback.style.color = '';
    }, 2500);
  }

  // dica extra: limpar localStorage ao abrir com ?reset=1
  if(location.search.indexOf('reset=1') !== -1){
    localStorage.removeItem('enigma_unlocked');
  }
})();

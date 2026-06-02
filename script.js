function openEnvelope() {
  document.getElementById('envWrap').style.display = 'none';
  document.getElementById('hint').style.display = 'none';

  const msg = document.getElementById('msgWrap');
  msg.style.display = 'flex';
}

function closeMessage() {
  document.getElementById('msgWrap').style.display = 'none';

  document.getElementById('envWrap').style.display = 'block';
  document.getElementById('hint').style.display = 'block';
}
var container = document.getElementById('container');
var div = document.createElement('div');
div.style.padding = '24px';
div.style.borderRadius = '12px';
div.style.cursor = 'pointer';
div.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
div.style.border = '1px solid rgba(255, 255, 255, 0.08)';
div.addEventListener('mouseenter', function() {
    div.style.transform = 'scale(1.02)';
    div.style.boxShadow = '0 4px 20px rgba(100, 180, 255, 0.15)';
});
div.addEventListener('mouseleave', function() {
    div.style.transform = 'scale(1)';
    div.style.boxShadow = 'none';
});
var paragraphe = document.createElement('p');
paragraphe.textContent = 'Ceci est un paragraphe';
paragraphe.style.fontSize = '18px';
paragraphe.style.lineHeight = '1.6';
paragraphe.style.padding = '16px';
paragraphe.style.borderRadius = '8px';
paragraphe.style.transition = 'all 0.3s ease';
div.appendChild(paragraphe);
container.appendChild(div);
paragraphe.textContent = 'Le texte a été modifié';
paragraphe.style.backgroundColor = 'lightblue';
paragraphe.style.textAlign = 'center';
paragraphe.style.color = '#1a1a2e';
paragraphe.style.fontWeight = '500';
div.addEventListener('click', function() {
    paragraphe.textContent = 'Un clic a été détecté';
    paragraphe.style.backgroundColor = '#ffd166';
    paragraphe.style.color = '#1a1a2e';
});
var btnStyle = document.createElement('button');
btnStyle.textContent = 'Changer le style de texte';
btnStyle.style.marginTop = '24px';
btnStyle.style.padding = '12px 24px';
btnStyle.style.border = 'none';
btnStyle.style.borderRadius = '8px';
btnStyle.style.background = 'linear-gradient(135deg, #00c6ff, #0072ff)';
btnStyle.style.color = 'white';
btnStyle.style.cursor = 'pointer';
btnStyle.style.fontWeight = '600';
btnStyle.style.fontSize = '16px';
btnStyle.style.boxShadow = '0 4px 15px rgba(0, 114, 255, 0.3)';
btnStyle.style.transition = 'all 0.3s ease';
btnStyle.style.width = '100%';
btnStyle.addEventListener('mouseenter', function() {
    btnStyle.style.transform = 'translateY(-2px)';
    btnStyle.style.boxShadow = '0 6px 20px rgba(0, 114, 255, 0.4)';
});
btnStyle.addEventListener('mouseleave', function() {
    btnStyle.style.transform = 'translateY(0)';
    btnStyle.style.boxShadow = '0 4px 15px rgba(0, 114, 255, 0.3)';
});
container.appendChild(btnStyle);
var isAlternateStyle = false;
btnStyle.addEventListener('click', function(e) {
    e.stopPropagation();
    isAlternateStyle = !isAlternateStyle;
    if (isAlternateStyle == true) {
        paragraphe.style.fontFamily = "'Courier New', Courier, monospace";
        paragraphe.style.fontStyle = 'italic';
        paragraphe.style.fontWeight = '800';
        paragraphe.style.letterSpacing = '2px';
        paragraphe.style.color = '#d90429';
    } else {
        paragraphe.style.fontFamily = 'inherit';
        paragraphe.style.fontStyle = 'normal';
        paragraphe.style.fontWeight = '500';
        paragraphe.style.letterSpacing = 'normal';
        paragraphe.style.color = '#1a1a2e';
    }
});

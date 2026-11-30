/* Exécution locale : node --test tests/rayon.test.cjs (depuis la racine du dépôt). */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calc, invalid } = require('../rayon.js');

const padel = {L:100,H:150,P:40,E:30,N:5,l:25,h:20,p:15,Q:100,S:1};

test('cas du manuel : cinq niveaux et orientation donnée', () => {
  assert.equal(invalid(padel), '');
  const {front,pile,rang,niv,theo,utile,ray,reste} = calc(padel,false);
  assert.deepEqual([front,pile,rang,niv,theo,utile,ray,reste], [4,1,2,8,40,40,40,60]);
});
test('pivot horizontal de 90 degrés, sans coucher le colis', () => {
  const result = calc(padel,true);
  assert.deepEqual([result.w,result.d,result.front,result.rang,result.theo,result.reste], [15,25,6,1,30,70]);
});
test('la profondeur du meuble ne doit pas être arrondie au plus proche', () => {
  assert.equal(calc({...padel,P:44.9},false).rang,2);
  assert.equal(calc({...padel,P:45},false).rang,3);
});
test('exemple d’épicerie : consigne de présentation avant réception', () => {
  const exemple = {L:90,H:120,P:32,E:30,N:4,l:15,h:18,p:12,Q:75,S:1};
  const {front,pile,rang,theo,ray,reste} = calc(exemple,false);
  assert.deepEqual([front,pile,rang,theo,ray,reste],[6,1,2,48,48,27]);
});
test('géométrie et stabilité peuvent donner deux capacités différentes', () => {
  const caisse = {...padel,l:20,h:12,p:20,N:3,H:90,Q:55};
  const result=calc(caisse,false);
  assert.deepEqual([result.front,result.pile,result.rang,result.theo,result.utile,result.ray,result.reste],[5,2,2,60,30,30,25]);
  assert.deepEqual([calc({...caisse,Q:12},false).ray,calc({...caisse,Q:12},false).reste],[12,0]);
});
test('aucun produit ou aucun emplacement', () => {
  assert.equal(calc({...padel,Q:0},false).ray,0);
  assert.equal(calc({...padel,l:101},false).reste,100);
});
test('les dixièmes de cm ne font pas perdre un emplacement', () => {
  assert.equal(calc({...padel,L:32.4,l:10.8},false).front,3);
});
test('les mesures impossibles ou des niveaux fractionnaires sont refusés', () => {
  for(const changes of [{E:31},{Q:-1},{N:4.5},{S:1.1},{h:0},{l:NaN},{P:151}]) {
    assert.notEqual(invalid({...padel,...changes}),'');
  }
});
test('conservation de la livraison dans 3 000 configurations', () => {
  for(let i=0;i<1500;i++){
    const c={...padel,L:10+27*(i%18),P:7+i%89,Q:i%120,S:1+i%3};
    for(const orientation of [false,true]){
      const result=calc(c,orientation);
      assert.equal(result.ray+result.reste,c.Q);
      assert.ok(0<=result.ray && result.ray<=result.utile && result.utile<=result.theo);
      assert.ok(result.front*result.w<=c.L && result.rang*result.d<=c.P);
    }
  }
});

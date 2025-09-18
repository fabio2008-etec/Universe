import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  cardImg: {
    width: '90%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  titulo: {
    color: '#cf9555',
    fontSize: 22,
    marginBottom: 10,
    marginLeft: 15,
    paddingHorizontal: 10,
  },
  descricao: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  btn:{
    backgroundColor: '#cf9555',    
    flex: 1,
    width: 100,
    fontWeight: 'bold',
    height: 50,
    alignItems: 'center',
    textAlign: 'center',
    justifyContent: 'center',
    borderRadius: 20,
   
    
  },
  boxBotoes: {
  flexDirection: 'row',  // <-- Coloca os botões lado a lado
  justifyContent: 'space-around', // Espaço igual entre eles
  alignItems: 'center',  // Centraliza verticalmente
  marginTop: 40,
  width: '100%', // Garante que ocupe toda a largura
},

});

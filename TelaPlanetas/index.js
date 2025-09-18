import React from "react";
import { ScrollView, View, Text, Image } from "react-native";
import estilos from './estilos';

// Corrija os caminhos de acordo com a sua pasta real
import imgHome from './assets/home.png';
import imgGalaxy from './assets/galaxy.png';
import imgPlanetas from './assets/asteroid.png';
import Planetas1 from './assets/1301-Sistema-solar-layout_site1.webp';
import Planetas2 from './assets/planeta-terra.webp';

export default function TelaPlanetas() {
  return (
    <ScrollView>
      <View style={estilos.container}>

        <Text style={estilos.titulo}>Planetas</Text>

        <Text style={estilos.descricao}>
          Os planetas do Sistema Solar são corpos celestes que orbitam o Sol com massa suficiente
          para que a sua própria gravidade possibilite que assumam uma forma arredondada,
          ou seja, a forma de equilíbrio estático.
        </Text>
        <Image source={Planetas1} style={estilos.cardImg} />

        <Text style={estilos.descricao}>
          Os planetas do nosso Sistema Solar formam um conjunto de oito planetas que giram em
          torno do sol. Eles são: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno.
        </Text>
        <Image source={Planetas2} style={estilos.cardImg} />

        <Text style={estilos.descricao}>
          A Terra é o terceiro planeta a contar do Sol e o quinto maior do Sistema Solar.
          Até onde se sabe, o planeta em que vivemos é o único do nosso sistema solar em condições
          de abrigar vida da forma como a conhecemos.
        </Text>

      </View>
    </ScrollView>
  );
}

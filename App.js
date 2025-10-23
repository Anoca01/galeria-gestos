import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
  Alert,
  StyleSheet,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function App() {
  const [imagens, setImagens] = useState([]);
  const [visualizando, setVisualizando] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [imagemSelecionada, setImagemSelecionada] = useState(null);

  const escolherImagem = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImagens([...imagens, { id: Date.now().toString(), uri: result.assets[0].uri }]);
    }
  };

  const abrirModalExcluir = (item) => {
    setImagemSelecionada(item);
    setModalVisivel(true);
  };

  const excluirImagem = () => {
    setImagens(imagens.filter((img) => img.id !== imagemSelecionada.id));
    setModalVisivel(false);
  };

  const abrirImagem = (item) => {
    setVisualizando(item);
  };

  const fecharImagem = () => {
    setVisualizando(null);
  };

  return (
    <View style={styles.container}>
      {visualizando ? (
        <View style={styles.fullScreenContainer}>
          <Pressable style={styles.botaoFechar} onPress={fecharImagem}>
            <Text style={styles.textoBotaoFechar}>✕</Text>
          </Pressable>
          <View style={styles.imagemBox}>
            <Image source={{ uri: visualizando.uri }} style={styles.fullScreenImage} />
          </View>
        </View>
      ) : (
        <>
          <TouchableOpacity style={styles.botaoAdd} onPress={escolherImagem}>
            <Text style={styles.textoBotaoAdd}>Adicionar Imagem</Text>
          </TouchableOpacity>

          <FlatList
            data={imagens}
            numColumns={3}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => abrirImagem(item)}
                onLongPress={() => abrirModalExcluir(item)}
                style={styles.itemContainer}
              >
                <Image source={{ uri: item.uri }} style={styles.itemImagem} />
              </Pressable>
            )}
          />
        </>
      )}

      {/* Modal de confirmação */}
      <Modal visible={modalVisivel} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalConteudo}>
            <Text style={styles.modalTexto}>Deseja excluir esta imagem?</Text>
            <View style={styles.modalBotoes}>
              <Pressable style={styles.botao} onPress={excluirImagem}>
                <Text style={styles.textoBotao}>Excluir</Text>
              </Pressable>
              <Pressable style={[styles.botao, styles.botaoCancelar]} onPress={() => setModalVisivel(false)}>
                <Text style={styles.textoBotao}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },
  botaoAdd: {
    backgroundColor: "#0080ff",
    margin: 10,
    padding: 10,
    borderRadius: 8,
  },
  textoBotaoAdd: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  itemContainer: {
    flex: 1,
    margin: 5,
    aspectRatio: 1,
  },
  itemImagem: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  fullScreenContainer: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  imagemBox: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  fullScreenImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain", // mostra a imagem inteira corretamente
  },
  botaoFechar: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 5,
  },
  textoBotaoFechar: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalConteudo: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: "80%",
  },
  modalTexto: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  modalBotoes: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  botao: {
    backgroundColor: "#0080ff",
    padding: 10,
    borderRadius: 8,
    minWidth: 100,
  },
  botaoCancelar: {
    backgroundColor: "gray",
  },
  textoBotao: {
    color: "#fff",
    textAlign: "center",
  },
});

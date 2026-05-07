import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet
} from 'react-native';

export default function App() {

  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [motivo, setMotivo] = useState('');

  const [citas, setCitas] = useState([]);
  const [editando, setEditando] = useState(false);
  const [idEditar, setIdEditar] = useState('');

  // VALIDAR HORA
  const validarHora = (hora) => {
    const regex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return regex.test(hora);
  };

  // VALIDAR NOMBRE (solo letras)
  const validarNombre = (nombre) => {
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    return regex.test(nombre);
  };

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre('');
    setFecha('');
    setHora('');
    setMotivo('');
  };

  // REGISTRAR CITA
  const registrarCita = () => {

    if (!nombre.trim()) {
      Alert.alert(
        'Error',
        'El nombre es obligatorio'
      );
      return;
    }

    if (!validarNombre(nombre)) {
      Alert.alert(
        'Error',
        'El nombre no debe contener números'
      );
      return;
    }

    if (!fecha.trim()) {
      Alert.alert(
        'Error',
        'La fecha es obligatoria'
      );
      return;
    }

    if (!hora.trim()) {
      Alert.alert(
        'Error',
        'La hora es obligatoria'
      );
      return;
    }

    if (!validarHora(hora)) {
      Alert.alert(
        'Error',
        'Formato de hora inválido. Ejemplo: 10:00'
      );
      return;
    }

    if (motivo.trim().length < 5) {
      Alert.alert(
        'Error',
        'El motivo debe tener mínimo 5 caracteres'
      );
      return;
    }

    const nuevaCita = {
      id: Date.now().toString(),
      nombre,
      fecha,
      hora,
      motivo
    };

    setCitas([...citas, nuevaCita]);

    Alert.alert(
      'Éxito',
      'Cita registrada correctamente'
    );

    limpiarFormulario();
  };

  // ELIMINAR CITA
  const eliminarCita = (id) => {

    const nuevasCitas = citas.filter(
      cita => cita.id !== id
    );

    setCitas(nuevasCitas);

    Alert.alert(
      'Eliminado',
      'Cita eliminada correctamente'
    );
  };

  // EDITAR CITA
  const editarCita = (cita) => {

    setNombre(cita.nombre);
    setFecha(cita.fecha);
    setHora(cita.hora);
    setMotivo(cita.motivo);

    setEditando(true);
    setIdEditar(cita.id);

    Alert.alert(
      'Editar',
      'Ahora puedes modificar la cita'
    );
  };

  // ACTUALIZAR CITA
  const actualizarCita = () => {

    if (!nombre.trim()) {
      Alert.alert(
        'Error',
        'El nombre es obligatorio'
      );
      return;
    }

    if (!validarNombre(nombre)) {
      Alert.alert(
        'Error',
        'El nombre no debe contener números'
      );
      return;
    }

    if (!fecha.trim()) {
      Alert.alert(
        'Error',
        'La fecha es obligatoria'
      );
      return;
    }

    if (!hora.trim()) {
      Alert.alert(
        'Error',
        'La hora es obligatoria'
      );
      return;
    }

    if (!validarHora(hora)) {
      Alert.alert(
        'Error',
        'Formato de hora inválido'
      );
      return;
    }

    if (motivo.trim().length < 5) {
      Alert.alert(
        'Error',
        'El motivo debe tener mínimo 5 caracteres'
      );
      return;
    }

    const nuevasCitas = citas.map(cita => {

      if (cita.id === idEditar) {

        return {
          ...cita,
          nombre,
          fecha,
          hora,
          motivo
        };
      }

      return cita;
    });

    setCitas(nuevasCitas);

    setEditando(false);
    setIdEditar('');

    Alert.alert(
      'Actualizado',
      'Cita actualizada correctamente'
    );

    limpiarFormulario();
  };

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Reserva de Citas
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del cliente"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Fecha"
        value={fecha}
        onChangeText={setFecha}
      />

      <TextInput
        style={styles.input}
        placeholder="Hora (10:00)"
        value={hora}
        onChangeText={setHora}
      />

      <TextInput
        style={styles.input}
        placeholder="Motivo"
        value={motivo}
        onChangeText={setMotivo}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={
          editando
            ? actualizarCita
            : registrarCita
        }
      >

        <Text style={styles.textoBoton}>
          {editando
            ? 'Actualizar Cita'
            : 'Registrar Cita'}
        </Text>

      </TouchableOpacity>

      <FlatList
        data={citas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.texto}>
              Nombre: {item.nombre}
            </Text>

            <Text style={styles.texto}>
              Fecha: {item.fecha}
            </Text>

            <Text style={styles.texto}>
              Hora: {item.hora}
            </Text>

            <Text style={styles.texto}>
              Motivo: {item.motivo}
            </Text>

            <View style={styles.botonesCard}>

              <TouchableOpacity
                style={styles.editar}
                onPress={() => editarCita(item)}
              >

                <Text style={styles.textoBoton}>
                  Editar
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={styles.eliminar}
                onPress={() => eliminarCita(item.id)}
              >

                <Text style={styles.textoBoton}>
                  Eliminar
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#fff'
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8
  },

  boton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10
  },

  texto: {
    fontSize: 16,
    marginBottom: 5
  },

  botonesCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },

  editar: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 8,
    width: '45%',
    alignItems: 'center'
  },

  eliminar: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 8,
    width: '45%',
    alignItems: 'center'
  }

});
function titulo() {
  // jsx es muy parecido al html pero no es html, es una sintaxis de javascript que se llama jsx,
  //  y se utiliza para escribir componentes de react, y se compila a javascript puro,
  // por eso podemos escribir html dentro de javascript, pero no es html, es jsx,
  // y se compila a javascript puro, por eso podemos escribir html dentro de javascript,
  const nombre = "Chanchito feliz";
  if (nombre) {
    return <h1>Hola {nombre}</h1>;
  }
  return <h1>Hola mundo</h1>;
}

export default titulo;

import { createContext, useState } from 'react'; //nos permite crear contextos para compartir datos entre componentes sin necesidad de pasar props manualmente en cada nivel

export const ThemeContext = createContext({//creamos un contexto llamado ThemeContext con un valor por defecto que es un objeto con dos propiedades: 'theme' y 'toggleTheme'
  theme: 'light',//valor por defecto del tema, en este caso 'light' (claro)
  toggleTheme: () => {}//función vacía que se usará para cambiar el tema, pero no hace nada por defecto. Se espera que esta función sea implementada en el proveedor del contexto (ThemeProvider) para permitir a los componentes hijos cambiar el tema.
});

export const ThemeProvider = ({ children }) => {//componente proveedor del contexto, que envuelve a los componentes hijos y les proporciona acceso al tema y a la función para cambiarlo
  const [theme, setTheme] = useState('light');  //estado local para almacenar el tema actual, inicializado con 'light' (claro)

  const toggleTheme = () => {// función para cambiar el tema entre 'light' y 'dark'. Utiliza la función setTheme para actualizar el estado del tema, alternando entre los dos valores.
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));//actualiza el estado del tema, alternando entre 'light' y 'dark'
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}> 
      {children}
    </ThemeContext.Provider>
  );
};
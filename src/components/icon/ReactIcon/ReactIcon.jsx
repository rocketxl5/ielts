import { IconContext } from 'react-icons'; 

export const ReactIcon = ({ value = {}, IconComponent }) => {
  console.log(value);
  
    return <IconContext.Provider value={{...value}}>
      <IconComponent />
    </IconContext.Provider>
  ;
}
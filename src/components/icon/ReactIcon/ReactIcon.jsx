import { IconContext } from 'react-icons'; 

export const ReactIcon = ({ value = {}, IconComponent }) => (
    <IconContext.Provider value={value}>
      <IconComponent />
    </IconContext.Provider>
  );

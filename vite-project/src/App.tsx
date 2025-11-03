import Button from '@mui/material/Button';
import './App.css'
import TextField from '@mui/material/TextField';
import { useState, useEffect } from 'react';
import axios from 'axios';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

function App() {
  const [input, setInput] = useState('')
  const [arr, setArr] = useState([])

  async function getSomeData() {
    const response = await axios.get('https://dummyjson.com/todos');
    console.log(response.data.todos);
    setArr(response.data.todos);

  }
  useEffect(() => {
    getSomeData()
  }, [])

  function handleChange(el): void {
    el.completed = el.completed ? false : true;
    setArr([...arr])
  

  }
  return (
    <>
      <div style={{ display: 'flex', gap: '100px' }}>
        <Button variant="contained" onClick={() => {
          setArr([...arr, { id: Math.random(), todo: input, completed: false, userId: 0 }])
        }}>Contained</Button>
        <TextField id="outlined-basic" label="Outlined" variant="outlined" onChange={(e) => { setInput(e.target.value) }} />
      </div>

      <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
        {arr.map((el: any) => {
          const labelId = `checkbox-list-label-${el.id}`;

          return (
            <ListItem
              key={el.id}

              disablePadding
            >
              <ListItemButton role={undefined} dense>
                <ListItemIcon>
                  <Checkbox
                    edge="start"
                    checked={el.completed}
                    tabIndex={-1}
                    disableRipple
                    onChange={() => handleChange(el)}
                  />

                </ListItemIcon>
                <ListItemText id={labelId} primary={el.todo} />

              </ListItemButton>
              <IconButton aria-label="delete" onClick={()=>{
                 setArr(arr.filter(item=>item.id!==el.id))
              }} >
                <DeleteIcon />
              </IconButton>
            </ListItem>
          );
        })}
      </List>

    </>
  )
}

export default App

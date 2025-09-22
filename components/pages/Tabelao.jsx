/* eslint-disable no-unused-vars */
import React from 'react';
import {DataGrid, GridSearchIcon} from '@mui/x-data-grid'
import {Box, Button, Grid, IconButton, InputBase, Link, Typography} from '@mui/material'
import { CustomButton, CustomDataGrid, CustomInputBase, CustomLink, CustomTypography } from './styles/Styles';
import SearchIcon from '@mui/icons-material/Search'; 
import ArrowRightIcon from '@mui/icons-material/ArrowRight';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 200,
    editable: false,
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
    editable: false,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
    editable: false,
  },
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    renderCell: (params) => (<CustomLink href={`/profile/${params.row.lastName}`}>MAIS </CustomLink>
    ),
    // valueGetter: (value, row) => `${} ${row.firstName || ''} ${row.lastName || ''}`,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 14 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 31 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 31 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 11 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
  { id: 10, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
  { id: 11, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
  { id: 12, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
  { id: 13, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];


const Tabelao = () => {
    return (
 <Box sx={{ height: 500, width: '100%'}}>
   <Box>                
   <CustomInputBase
      placeholder='Pesquisar...'
      size='small'
      startAdornment={<GridSearchIcon sx={{ mr: 1, my: 0.5 }} />}
      sx={{ m: 2, p: 0.1, border: '1px solid #ccc',
      borderRadius: 1,
      width: '40%' }} />

      Total: {rows.length}</Box>

      <Grid container columns={3} spacing={2} sx={{mb: 2}}>
        <Grid size={1} sx={{ textAlign: 'left'}}>
          <CustomTypography variant="caption"  gutterBottom>
            Label 1
          </CustomTypography>
          <Typography variant='body1'>
            Content 1
          </Typography>
        </Grid>
        <Grid size={1} sx={{ textAlign: 'left'}}>
          <CustomTypography variant="caption"  gutterBottom>
            Label 2
          </CustomTypography>
          <Typography variant='body1'>
            Content 2
          </Typography>
        </Grid>
        <Grid size={1} sx={{ textAlign: 'left'}}>
          <CustomTypography variant="caption"  gutterBottom>
            Label 3
          </CustomTypography>
          <Typography variant='body1'>Content 3</Typography>
        </Grid>
        <Grid size={1} sx={{ textAlign: 'left'}}>
          <CustomTypography variant="caption"  gutterBottom>
            Label 4
          </CustomTypography>
          <Typography variant='body1'>Content 4</Typography>
        </Grid>
        <Grid size={1} sx={{ textAlign: 'left'}}>
          <CustomTypography variant="caption"  gutterBottom>
            Label 5
          </CustomTypography>
          <Typography variant='body1'>Content 5</Typography>
        </Grid>
        <Grid size={1} sx={{ textAlign: 'left', alignItems: 'center', justifyContent: 'center', display: 'flex'}}>
        <CustomButton>botaozao</CustomButton>
        </Grid>
      </Grid>
      
      <CustomDataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5]}
        estimatedRowCount
        disableRowSelectionOnClick
         showToolbar
      />
    </Box>
    );
};

export default Tabelao;
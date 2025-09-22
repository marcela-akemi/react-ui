import styled from '@emotion/styled';
import TabPanel from '@mui/lab/TabPanel';
import { Button, InputBase, Tab, Tabs, Typography, Link } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

export const CustomTabPanel = styled(TabPanel)`
  /* This targets .MuiTabPanel-root */
  background-color: #fff;
  padding: 0px;
  border-radius: 0px;
  color: #333;
  min-height: 200px;
`;

export const CustomTab = styled(Tab)`
  /* This targets .MuiTab-root */
  color: #333;
  min-height: 48px;
  padding: 12px 16px;
  border-radius: 0px;
  background-color: #f5f5f5;

  &:hover {
    background-color: #dadadaff;
  }
    &.Mui-selected {
    color: #000000;
    background-color: #f5f5f5;
    font-weight: bold;
  }
`;

export const CustomTabs = styled(Tabs)`
  /* This targets .MuiTabs-root */
  background-color: #f5f5f5;
  width: '100%';
  border-radius: 0px;
  .MuiTabs-indicator {
    background-color: #ff5100;
  }
  .MuiTabs-scrollButtons {
    background-color: #f5f5f5;
    color: #ff5100;
  }
`;

export const CustomDataGrid = styled(DataGrid)`
    /* This targets .MuiDataGrid-root */
    background-color: #ffffff;
    border: none;
    border-radius: 0px;

    .MuiDataGrid-columnHeaders {
        background-color: #1976d2;
        //border-bottom: 2px solid #333;
        color: #000000;
        font-size: 18px;
     
    }
    .MuiDataGrid-cell {
        /* border-bottom: 0px solid #ff0000;
        border-top: 0px solid #ff0000; */
        border: none;
        font-size: 16px;

    
    }
    .MuiDataGrid-row{
        border: 0;
    }
    .MuiDataGrid-rowBorderColor {
        border-color: #ff0000;
    }
    .MuiDataGrid-row:nth-of-type(even){
        background-color: #f1f1f1;
    }
    .MuiDataGrid-row:nth-of-type(odd){
        background-color: #ffffff;
    }
    .MuiDataGrid-row:hover {
        background-color: #000000;
        color: #ffffff;
    }
    .MuiDataGrid-footerContainer {
        background-color: #ffffff;
        color: #000000;
    }
    .MuiDataGrid-selectedRowCount {
        background-color: #1976d2;
        color: #fff;
        font-size: 14px;
    }   
    .MuiDataGrid-iconSeparator {
        display: none;
    }

    
`
export const CustomInputBase = styled(InputBase)`
    border: 1px solid #ccc;
    background-color: #fff;
    border-radius: 5px;
    padding: 2px;
    width: 100%;
    max-width: 400px;
    margin-bottom: 16px;
    &:focus-within {
        border-color: #ff5100;

    }
    .MuiInputBase-input {
        padding: 2px;
    }
`
export const CustomTypography = styled(Typography)`
    color: #000000;
`

export const CustomButton = styled(Button)`
    color: #ffffff;
    background-color: #ff7300;
    &:hover {
        background-color: #e65c00;
    }
`
export const CustomLink = styled(Link)`
    color: #ff7300;
    text-decoration: none;

    &:hover {
        color: #fff;
        
    }
`
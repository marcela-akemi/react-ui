/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-undef */
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import React from 'react';
import TabContext from '@mui/lab/TabContext';
import TabPanel from '@mui/lab/TabPanel';
import Tabelao from './Tabelao';
import { CustomTab, CustomTabPanel, CustomTabs } from './styles/Styles';
import { InputBase } from '@mui/material';

const TabsComponent = () => {
    const [value, setValue] = React.useState(0);
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    return (
        <Box sx={{ maxWidth: {xs: 320, sm: 480, md: 800}, bgcolor: 'background.paper' }}>
            <TabContext value={value}>

            <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
               <CustomTabs
                value={value}
                onChange={handleChange}
                variant='scrollable'
                scrollButtons
                allowScrollButtonsMobile
                aria-label="basic tabs example">

               <CustomTab label="Item One" value={0}/>
                <CustomTab label="Item Two" value={1}/>
                <CustomTab label="Item Three" value={2}/>
                <CustomTab label="Item Four" value={3}/>
                <CustomTab label="Item Five" value={4}/>
                <CustomTab label="Item Six" value={5}/>
                <CustomTab label="Item Seven" value={6}/>
                <CustomTab label="Item Eight" value={7}/>
            </CustomTabs>
            </Box>
            <CustomTabPanel value={0}><Tabelao/></CustomTabPanel>
            <CustomTabPanel value={1}>Item Two</CustomTabPanel>
            <CustomTabPanel value={2}>Item Three</CustomTabPanel>
            <CustomTabPanel value={3}>Item Four</CustomTabPanel>
            <CustomTabPanel value={4}>Item Five</CustomTabPanel>
            <CustomTabPanel value={5}>Item Six</CustomTabPanel>
            <TabPanel value={6}>Item Seven</TabPanel>
            <TabPanel value={7}>Item Eight</TabPanel>
            </TabContext>
       
        </Box>
    );
}

export default TabsComponent;
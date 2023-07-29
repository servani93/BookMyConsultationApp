import React,{Component} from 'react';
import Header from '../../common/header/Header';
import TabContainer from '../../common/tabContainer/TabContainer';
import Appointment from '../appointment/Appointment';
import DoctorList from '../doctorList/DoctorList';


class Home extends Component{
    render(){
        return(
            <div>
                <Header />
                <TabContainer label1="DOCTORS" label2="APPOINTMENT" 
                content1=<DoctorList/> content2=<Appointment/> indicatorColor="primary"/>
            </div>
        );
            
       
    }
}
export default Home;
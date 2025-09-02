import React from 'react';
import {Header, IconBtn, Left, Wrapper,  Separator } from '../../../components/utils';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import BottomTabView from '../../../components/BottomTabView';
import ProfileHeader from './ProfileHeader';

const ProfileScreen = ({navigation}) => {

  return (
    <Wrapper>
        {/* <Header>
            <Left>
                <IconBtn icon={'arrowleft'} size={responsiveFontSize(3.5)}
							onPress={() => navigation.goBack()}  />
                          
            </Left>
        </Header> */}
        
        <ProfileHeader/>
       
        <Separator/>    
         
        <BottomTabView />
      
    </Wrapper>
  );
};

export default ProfileScreen;
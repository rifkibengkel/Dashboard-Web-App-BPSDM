// import modules
import React from 'react';
import Link from 'next/link';

// import material modules
import Collapse from '@mui/material/Collapse';

// import material icons
import { ExpandLess, ExpandMore } from '@mui/icons-material';

// import interfaces
import { PropsList } from '../Sidebar.types';

// import sidebar
import {
  SidebarIcon,
  SidebarIconContainer,
  SidebarList,
  SidebarListButton,
  SidebarListText,
  SidebarListTextActive
} from '../Sidebar.styled';
import IconSelector from '@/components/CustomIcon';
import Box from '@mui/material/Box';
import { Avatar, Badge } from '@mui/material';

const NestedListComponent = (props: PropsList) => {
  // desctructuring props
  const { menu, currRoute }: any = props;

  // define state is open collapse
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  // define handle is open collapse
  const handleIsOpen = () => {
    setIsOpen(prev => !prev);
  };
  return (
    <React.Fragment>
      <SidebarList disablePadding>
        <SidebarListButton active={false} onClick={handleIsOpen}>
          <SidebarIconContainer className="custom-sidebar-menu" active={false}>
            <SidebarIcon className="custom-sidebar-menu" style={{ marginLeft: '15px' }} active={false}>
              {
                <Badge color="error" variant="dot" invisible={(menu?.unread || 0) > 0 ? false : true}>
                  <IconSelector type={menu.icon || ''} />
                </Badge>
              }
            </SidebarIcon>
          </SidebarIconContainer>
          <SidebarListText
            style={{ marginLeft: '40px' }}
            primary={menu.menu}
            primaryTypographyProps={{ fontSize: '0.875rem' }}
          />

          <Box style={{ zIndex: 1000 }}>{isOpen ? <ExpandLess /> : <ExpandMore />}</Box>
        </SidebarListButton>
      </SidebarList>
      {menu?.child &&
        menu.child.map((item: any) => (
          <Collapse key={item.id} in={isOpen} timeout="auto" unmountOnExit>
            <SidebarList disablePadding>
              <Link href={item.path}>
                <SidebarListButton className="custom-sidebar-menu" active={item.path === currRoute} sub>
                  <SidebarListTextActive active={item.path === currRoute}>
                    <SidebarListText primary={item.menu} primaryTypographyProps={{ fontSize: '0.875rem' }} />
                  </SidebarListTextActive>
                  {(item?.unread || 0) > 0 ? (
                    <Avatar
                      style={{
                        width: 18,
                        height: 18,
                        backgroundColor: '#FA3A45',
                        color: 'white',
                        fontSize: '10px',
                        fontWeight: '600'
                      }}
                    >
                      {item.unread}
                    </Avatar>
                  ) : null}
                </SidebarListButton>
              </Link>
            </SidebarList>
          </Collapse>
        ))}
    </React.Fragment>
  );
};

export default NestedListComponent;

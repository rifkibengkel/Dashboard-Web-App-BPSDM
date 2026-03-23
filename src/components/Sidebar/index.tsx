// import modules
import React from 'react';
import { useRouter } from 'next/router';
import { NestedList, SingleList } from './Menu';
import { SidebarHeader, SidebarListContainer } from './Sidebar.styled';
import { Menu } from '@/lib/services/session';
import Box from '@mui/material/Box';

interface PropsSidebar {
  menu: Menu[];
}

const SidebarComponent = (props: PropsSidebar) => {
  const { menu } = props;

  // define current route
  const router = useRouter();
  const currentRoute = router.pathname;

  return (
    <React.Fragment>
      <SidebarHeader
        sx={{
          marginTop: '35px'
        }}
      ></SidebarHeader>

      <Box className="custom-sidebar">
        {menu?.map(item => (
          <SidebarListContainer key={item.id}>
            {item.child.length === 0 ? (
              <SingleList menu={item} currRoute={currentRoute} />
            ) : (
              <NestedList menu={item} currRoute={currentRoute} />
            )}
          </SidebarListContainer>
        ))}
      </Box>
    </React.Fragment>
  );
};

export default React.memo(SidebarComponent);

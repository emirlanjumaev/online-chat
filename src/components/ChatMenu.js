import React from "react";
import { IconButton, Menu } from "@mui/material";

export default function ChatMenu({ children, Icon }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div>
      <IconButton aria-label="delete" className="" onClick={handleClick}>
        {Icon}
      </IconButton>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": "basic-button",
          },
        }}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          const originalOnClick = child.props.onClick;

          return React.cloneElement(child, {
            onClick: (event) => {
              originalOnClick(event);
              handleClose();
            },
          });
        })}
      </Menu>
    </div>
  );
}

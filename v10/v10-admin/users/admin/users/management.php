<?php

$GalleryID = intval($_GET['option_id']);

include(dirname(__FILE__) . "/../../../nav-menu.php");

if(empty($_GET['wp_user_id'])){
    include("management-show-users.php");
}

if(!empty($_GET['wp_user_id'])){
    include("management-show-user.php");
}

<?php
add_action('cg_create_fb_sites','cg_create_fb_sites');
if(!function_exists('cg_create_fb_sites')){
    function cg_create_fb_sites($nextIDgallery){

        global $wpdb;

        $tablename = $wpdb->prefix . "contest_gal1ery";

        $picsSQL = $wpdb->get_results("SELECT id, Timestamp, NamePic, ImgType, WpUpload FROM $tablename WHERE GalleryID = '$nextIDgallery' AND Active='1' ");
        $uploadFolder = wp_upload_dir();
        $GalleryID = $nextIDgallery;
        $blog_title = get_bloginfo();

        foreach($picsSQL as $object){

            include(__DIR__.'/../../v10/v10-admin/gallery/change-gallery/4_2_fb-creation.php');

        }


    }
}


//Notice: Undefined offset: 1 in /home3/ralphpayne/public_html/wp-content/plugins/contest-gallery/v10/v10-admin/gallery/wp-uploader.php on line 45

//Notice: getimagesize(): Read error! in /home3/ralphpayne/public_html/wp-content/plugins/contest-gallery/v10/v10-admin/gallery/wp-uploader.php on line 64


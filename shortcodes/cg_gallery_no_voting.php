<?php


if(!function_exists('contest_gal1ery_frontend_gallery_no_voting')){

    function contest_gal1ery_frontend_gallery_no_voting($atts){

        // PLUGIN VERSION CHECK HERE

        contest_gal1ery_db_check();

        if(is_admin()){
            return '';
        }

        extract( shortcode_atts( array(
            'id' => ''
        ), $atts ) );
        $galeryID = trim($atts['id']);

        $frontend_gallery = '';

        $wp_upload_dir = wp_upload_dir();
        $optionsFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-options.json';

        if(file_exists($optionsFile)){

            $isOnlyGalleryNoVoting = true;

            $fp = fopen($optionsFile, 'r');
            $options =json_decode(fread($fp,filesize($optionsFile)),true);
            fclose($fp);
            include(__DIR__.'/../v10/include-scripts-v10.php');

        }
        else{

            $usedShortcode = 'cg_gallery_no_voting';

            include(__DIR__.'/../prev10/information.php');

        }

        return $frontend_gallery;

    }
}

?>
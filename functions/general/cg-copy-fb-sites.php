<?php
add_action('cg_copy_fb_sites','cg_copy_fb_sites');
if(!function_exists('cg_copy_fb_sites')){
    function cg_copy_fb_sites($galleryIds){

        $galleryId = $galleryIds['idToCopy'];
        $nextGalleryId = $galleryIds['nextIDgallery'];
        $wp_upload_dir = wp_upload_dir();
        $directoryPrev = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galleryId;
        $directoryNext = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$nextGalleryId;
        $galleryFiles = scandir($directoryPrev);

        foreach ($galleryFiles as $item) {
            if(strpos($item,'.html')){
                copy($directoryPrev.'/'.$item,$directoryNext.'/'.$item);
            }
        }

    }
}
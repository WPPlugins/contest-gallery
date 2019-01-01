<?php
return array(

    $tablename => array(
        'CountS' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => '0'),// Update ab 11.06.2016
        'WpUpload' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),// Update ab 09.2.12.2016
        'Width' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),
        'Height' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),
        'WpUserId' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),// Update ab 02.03.2017
        'rSource' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => '0'),// Update 29.2.11.2018
        'rThumb' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => '0'),
        'addCountS' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '0'),// Update 17.06.2018
        'addCountR1' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '0'),// Update 02.07.2018
        'addCountR2' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '0'),
        'addCountR3' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '0'),
        'addCountR4' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '0'),
        'addCountR5' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '0'),
        'Category' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '0')// Update 22.07.2018
    ),
    $tablename_ip => array(
        'RatingS' => array('COLUMN_TYPE' => 'INT(1)','DEFAULT' => '0'),// Update ab 11.06.2016
        'WpUserId' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),// Update am 29.2.13.2017
        'IP' => array('COLUMN_TYPE' => 'VARCHAR(99)','DEFAULT' => '')// Update am 15.08.2018
    ),
    $tablename_options => array(
        'HideUntilVote' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''), // first update
        'ActivateUpload' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'ContestEnd' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'ContestEndTime' => array('COLUMN_TYPE' => 'VARCHAR(100)','DEFAULT' => ''),
        'ShowAlways' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'CheckLogin' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'CommentsOutGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 01.01.2016
        'RatingOutGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'ForwardToURL' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),//  Update ab 05.02.2016
        'ForwardFrom' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),
        'ForwardType' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '0'),
        'MaxResJPGwidth' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '800'),//  Update ab 27.02.2016
        'MaxResJPGheight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '600'),
        'MaxResPNGwidth' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '800'),
        'MaxResPNGheight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '600'),
        'MaxResGIFwidth' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '800'),
        'MaxResGIFheight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '600'),
        'ActivatePostMaxMB' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 05.03.2016
        'PostMaxMB' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '2'),
        'ActivateBulkUpload' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'BulkUploadQuantity' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => '3'),
        'InformAdmin' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 13.03.2016
        'BulkUploadMinQuantity' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 23.04.2016
        'ShowAlwaysInfoSlider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'FullSizeImageOutGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 26.0.54.2016
        'FullSizeImageOutGalleryNewTab' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'SinglePicView' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'OnlyGalleryView' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'InfiniteScroll' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 26.0.55.2016
        'FbLikeGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 26.0.53.2016
        'FbLikeGalleryVote' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'RandomSort' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 13.08.2016
        'AdjustThumbLook' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'VotesPerUser' => array('COLUMN_TYPE' => 'INT(5)','DEFAULT' => ''),
        'HideInfo' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 27.02.2017
        'ShowOnlyUsersVotes' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update am 29.2.13.2017
        'FbLikeGoToGalleryLink' => array('COLUMN_TYPE' => 'VARCHAR(1000)','DEFAULT' => ''),
        'Version' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => ''),// Update 27.01.2018
        'Manipulate' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '0'),// Update 17.06.2018
        'ShowOther' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),
        'CatWidget' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1')//Update 22.07.2018
    ),
    $tablename_options_visual => array(
        'ThumbViewBorderOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '1'), // first update
        'HeightViewBorderOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '1'),
        'RowViewBorderOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '1'),
        'ThumbViewBorderRadius' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => ''),// Update ab 13.08.2016
        'HeightViewBorderRadius' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => ''),
        'RowViewBorderRadius' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => ''),
        'HeightViewSpaceHeight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => ''),
        'RowViewSpaceHeight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => ''),
        'TitlePositionGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),
        'RatingPositionGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),
        'CommentPositionGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),
        'ActivateGalleryBackgroundColor' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),
        'GalleryBackgroundColor' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '#ffffff'),
        'GalleryBackgroundOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '1'),
        'FormRoundBorder' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),// Hinzugefügt am 29.2.14.2017
        'FormBorderColor' => array('COLUMN_TYPE' => 'VARCHAR(256)','DEFAULT' => ''),
        'FormButtonColor' => array('COLUMN_TYPE' => 'VARCHAR(256)','DEFAULT' => ''),
        'FormButtonWidth' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),
        'FormInputWidth' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => ''),
        'OriginalSourceLinkInSlider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),// Update 24.12.2017
        'PreviewInSlider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1'),
        'Active' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1')// Update 18.08.2018
    ),
    $tablename_form_input => array(
        'Show_Slider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),// Update ab 01.01.2016
        'Use_as_URL' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => ''),//  Update ab 05.02.2016
        'Active' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1')//  Update Sommer 2018, nachträgliches Hinzufügen dieser Zeile 11.17.2018
    ),
    $tablename_pro_options => array(
        'CatWidget' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1')// Update 22.07.2018
    ),
    $tablename_create_user_form => array(
        'Active' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => '1')// Update 18.08.2018
    ),


)

?>
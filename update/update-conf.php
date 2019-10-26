<?php
return array(
    $tablename_email => array(
        'Content' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
    ),
    $tablename_email_admin => array(
        'Content' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
    ),
    $tablename_options_input => array(
        'Confirmation_Text' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
    ),
    $tablename_entries => array(
        'Long_Text' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
    ),
    $tablename => array(
        'CountS' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),// Update ab 11.06.2016
        'WpUpload' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),// Update ab 09.2.12.2016
        'Width' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),
        'Height' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),
        'WpUserId' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),// Update ab 02.03.2017
        'rSource' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),// Update 29.2.11.2018
        'rThumb' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),
        'addCountS' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),// Update 17.06.2018
        'addCountR1' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),// Update 02.07.2018
        'addCountR2' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'addCountR3' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'addCountR4' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'addCountR5' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'Category' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),// Update 22.07.2018
        'Exif' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""')// Update 15.07.2019
    ),
    $tablename_ip => array(
        'RatingS' => array('COLUMN_TYPE' => 'INT(1)','DEFAULT' => 0),// Update ab 11.06.2016
        'WpUserId' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),// Update am 29.2.13.2017
        'IP' => array('COLUMN_TYPE' => 'VARCHAR(99)','DEFAULT' => '""'),// Update am 15.08.2018
        'VoteDate' => array('COLUMN_TYPE' => 'VARCHAR(30)','DEFAULT' => '""'),// Update am 17.03.2019
        'Tstamp' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),// Update am 17.03.2019
        'OptionSet' => array('COLUMN_TYPE' => 'VARCHAR(30)','DEFAULT' => '""'),// Update 11.06.2019
        'CookieId' => array('COLUMN_TYPE' => 'VARCHAR(99)','DEFAULT' => '""')// Update 11.06.2019
    ),
    $tablename_options => array(
        'HideUntilVote' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0), // first update
        'ActivateUpload' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'ContestEnd' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'ContestEndTime' => array('COLUMN_TYPE' => 'VARCHAR(100)','DEFAULT' => '""'),
        'ShowAlways' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),
        'CheckLogin' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'CommentsOutGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 01.01.2016
        'RatingOutGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'ForwardToURL' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),//  Update ab 05.02.2016
        'ForwardFrom' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),
        'ForwardType' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'MaxResJPGwidth' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 800),//  Update ab 27.02.2016
        'MaxResJPGheight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 600),
        'MaxResPNGwidth' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 800),
        'MaxResPNGheight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 600),
        'MaxResGIFwidth' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 800),
        'MaxResGIFheight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 600),
        'ActivatePostMaxMB' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 05.03.2016
        'PostMaxMB' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 2),
        'ActivateBulkUpload' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'BulkUploadQuantity' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 3),
        'InformAdmin' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 13.03.2016
        'BulkUploadMinQuantity' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 23.04.2016
        'ShowAlwaysInfoSlider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'FullSizeImageOutGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 26.0.54.2016
        'FullSizeImageOutGalleryNewTab' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'SinglePicView' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'OnlyGalleryView' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'InfiniteScroll' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 26.0.55.2016
        'FbLikeGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 26.0.53.2016
        'FbLikeGalleryVote' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'RandomSort' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 13.08.2016
        'AdjustThumbLook' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'VotesPerUser' => array('COLUMN_TYPE' => 'INT(5)','DEFAULT' => 0),
        'HideInfo' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 27.02.2017
        'ShowOnlyUsersVotes' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update am 29.2.13.2017
        'FbLikeGoToGalleryLink' => array('COLUMN_TYPE' => 'VARCHAR(1000)','DEFAULT' => '""'),
        'Version' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '""'),// Update 27.01.2018
        'ShowOther' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),
        'CatWidget' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),//Update 22.07.2018
        'RandomSortButton' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),//Update 17.12.2018
        'FullSizeGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),//Update 18.12.2018
        'FullSizeSlideOutStart' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),//Update 18.12.2018
        'CheckIp' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),//Update 11.06.2019
        'CheckCookie' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),//Update 11.06.2019
        'CheckCookieAlertMessage' => array('COLUMN_TYPE' => 'VARCHAR(1000)','DEFAULT' => '""'),//Update 11.06.2019
        'SliderLook' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),//Update 23.06.2019
        'SliderLookOrder' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),//Update 23.06.2019
        'RegistryUserRole' => array('COLUMN_TYPE' => 'VARCHAR(1000)','DEFAULT' => '"contest_gallery_user"')//Update 01.09.2019
    ),
    $tablename_options_visual => array(
        'ThumbViewBorderOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => 1), // first update
        'HeightViewBorderOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => 1),
        'RowViewBorderOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => 1),
        'ThumbViewBorderRadius' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),// Update ab 13.08.2016
        'HeightViewBorderRadius' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'RowViewBorderRadius' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'HeightViewSpaceHeight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'RowViewSpaceHeight' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 0),
        'TitlePositionGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),
        'RatingPositionGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),
        'CommentPositionGallery' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),
        'ActivateGalleryBackgroundColor' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),
        'GalleryBackgroundColor' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '"#ffffff"'),
        'GalleryBackgroundOpacity' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => 1),
        'FormRoundBorder' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),// Hinzugefügt am 29.2.14.2017
        'FormBorderColor' => array('COLUMN_TYPE' => 'VARCHAR(256)','DEFAULT' => '""'),
        'FormButtonColor' => array('COLUMN_TYPE' => 'VARCHAR(256)','DEFAULT' => '""'),
        'FormButtonWidth' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),
        'FormInputWidth' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 0),
        'OriginalSourceLinkInSlider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),// Update 24.12.2017
        'PreviewInSlider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),
        'Active' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1)// Update 18.08.2018
    ),
    $tablename_form_input => array(
        'Show_Slider' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 01.01.2016
        'Use_as_URL' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),//  Update ab 05.02.2016
        'Field_Content' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019,
        'ReCaKey' => array('COLUMN_TYPE' => 'VARCHAR(200)','DEFAULT' => '""'),// Update ab 08.04.2019
        'ReCaLang' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '""'),// Update ab 08.04.2019
        'Active' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1)// Update ab 23.06.2019 <<< Feld aber schon länger vorhanden

    ),
    $tablename_form_output => array(
        'Field_Content' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""')// Update ab 23.02.2019
    ),
    $tablename_pro_options => array(
        'CatWidget' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),// Update 22.07.2018,
        'Search' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),// Update 01.01.2019
        'GalleryUpload' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update 20.01.2019
        'GalleryUploadTextBefore' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'GalleryUploadTextAfter' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'GalleryUploadConfirmationText' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update 20.01.2019
        'ShowNickname' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update 15.02.2019
        'ForwardAfterRegText' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'ForwardAfterLoginText' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'TextEmailConfirmation' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'TextAfterEmailConfirmation' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'RegUserUploadOnlyText' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'MinusVote' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 03.03.2019
        'SlideTransition' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '"translateX"'),// Update ab 26.04.2019
        'VotesInTime' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 30.05.2019
        'VotesInTimeQuantity' => array('COLUMN_TYPE' => 'INT(11)','DEFAULT' => 1),// Update ab 30.05.2019
        'VotesInTimeIntervalReadable' => array('COLUMN_TYPE' => 'VARCHAR(40)','DEFAULT' => '"24:00"'),// Update ab 30.05.2019
        'VotesInTimeIntervalSeconds' => array('COLUMN_TYPE' => 'INT(20)','DEFAULT' => 86400),// Update ab 30.05.2019
        'VotesInTimeIntervalAlertMessage' => array('COLUMN_TYPE' => 'VARCHAR(200)','DEFAULT' => '""'),// Update ab 30.05.2019
        'ShowExif' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update 15.07.2019
        'SliderFullWindow' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update 27.07.2019,
        'HideRegFormAfterLogin' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 19.08.2019
        'HideRegFormAfterLoginShowTextInstead' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update ab 19.08.2019
        'HideRegFormAfterLoginTextToShow' => array('COLUMN_TYPE' => 'VARCHAR(1000)','DEFAULT' => '""'),// Update ab 19.08.2019
        'Manipulate' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1),// Update 17.06.2018 (Nachträglich hinzugefügt am 15.09.2019)
        'RegUserGalleryOnly' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 0),// Update 06.10.2019
        'RegUserGalleryOnlyText' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""')// Update 06.10.2019
    ),
    $tablename_create_user_entries => array(
        'Field_Content' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""')// Update ab 23.02.2019
    ),
    $tablename_create_user_form => array(
        'Field_Content' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019,
        'ReCaKey' => array('COLUMN_TYPE' => 'VARCHAR(200)','DEFAULT' => '""'),// Update ab 08.04.2019
        'ReCaLang' => array('COLUMN_TYPE' => 'VARCHAR(20)','DEFAULT' => '""'),// Update ab 08.04.2019
        'Active' => array('COLUMN_TYPE' => 'TINYINT','DEFAULT' => 1)// Update ab 23.06.2019 <<< Feld aber schon länger vorhanden
    ),
    $tablename_mail_confirmation => array(
        'Content' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""'),// Update ab 23.02.2019
        'ConfirmationText' => array('COLUMN_TYPE' => 'TEXT','DEFAULT' => '""')// Update ab 23.02.2019
    ),


)

?>
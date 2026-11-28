-- Cambridge question papers and mark schemes linked from the board's own
-- /past-papers/ pages: the current sitting (June 2024) and the specimen sets
-- those pages still publish. Every URL answered %PDF- before it was written.
-- Older sittings are behind the School Support Hub and are not linked.

begin;

with v(id, qp, ms) as (values
  ('00c1f975-e22b-4888-b345-68d1f4d36a21'::uuid, 'https://www.cambridgeinternational.org/Images/751752-2020-specimen-paper-6.pdf', 'mark-schemes/pmt/9709-paper-6-specimen-2020-ms.pdf'),
  ('06ad387a-e735-4532-9b22-dea288a60806'::uuid, 'https://www.cambridgeinternational.org/Images/673637-june-2024-question-paper-31.pdf', 'mark-schemes/c23b1acf-fc20-4f4d-92d6-ee399d841c17.pdf'),
  ('071cfce8-405c-4146-bd34-ed67525e5ca4'::uuid, 'https://www.cambridgeinternational.org/Images/751750-2020-specimen-paper-4.pdf', 'mark-schemes/pmt/9709-paper-4-specimen-2020-ms.pdf'),
  ('0bfbf77a-3aa7-4f28-9123-af339a0feea5'::uuid, 'https://www.cambridgeinternational.org/Images/595786-2023-specimen-paper-4.pdf', 'mark-schemes/pmt/0625-paper-4-42--specimen-2023-ms.pdf'),
  ('0c98801b-53b7-4ed8-a11a-f853178fbf16'::uuid, 'https://www.cambridgeinternational.org/Images/751265-2022-specimen-paper-3.pdf', 'mark-schemes/pmt/9702-paper-3-specimen-2022-ms.pdf'),
  ('0dc34e4a-304e-4adb-8c92-87678353a078'::uuid, 'https://www.cambridgeinternational.org/Images/567745-june-2024-question-paper-21.pdf', 'mark-schemes/pmt/9709-paper-2-may-june-2024-v1-ms.pdf'),
  ('13d2a999-e226-41a4-b96e-2dc8e37bc8b3'::uuid, 'https://www.cambridgeinternational.org/Images/673628-june-2024-question-paper-11.pdf', 'mark-schemes/pmt/9618-paper-1-may-june-2024-v1-ms.pdf'),
  ('141d8e4f-7aeb-4b79-9be5-e0eddad6e908'::uuid, 'https://www.cambridgeinternational.org/Images/671439-june-2024-question-paper-41.pdf', 'mark-schemes/9298fa47-d2aa-4eb8-8d75-05724f648da4.pdf'),
  ('16541764-6103-4d83-9b38-c02003a4d632'::uuid, 'https://www.cambridgeinternational.org/Images/569925-june-2024-question-paper-31.pdf', 'mark-schemes/pmt/0580-paper-3-32--may-june-2024-v1-ms.pdf'),
  ('197ca49b-e125-4919-b3b1-b4213e19d725'::uuid, 'https://www.cambridgeinternational.org/Images/649824-june-2024-question-paper-61.pdf', 'https://www.cambridgeinternational.org/Images/649818-june-2024-mark-scheme-paper-61.pdf'),
  ('26a9f3c8-e0f2-421b-a50a-99bfcdc6cdad'::uuid, 'https://www.cambridgeinternational.org/Images/595789-2023-specimen-paper-6.pdf', 'mark-schemes/pmt/0625-paper-6-62--specimen-2023-ms.pdf'),
  ('2d33d3ea-8d77-4303-acfe-c0d9473d00d9'::uuid, 'https://www.cambridgeinternational.org/Images/673793-june-2024-question-paper-41.pdf', 'mark-schemes/pmt/9709-paper-4-may-june-2024-v1-ms.pdf'),
  ('30d6be9e-e0b7-4f44-96ce-0853d3bf1152'::uuid, 'https://www.cambridgeinternational.org/Images/673628-june-2024-question-paper-11.pdf', 'mark-schemes/66317f03-d2e6-4cac-a24e-b5c2b591984b.pdf'),
  ('34ac2c88-5e0b-4951-bee8-8ab29b66b422'::uuid, 'https://www.cambridgeinternational.org/Images/751270-2022-specimen-paper-5.pdf', 'mark-schemes/pmt/9702-paper-5-specimen-2022-ms.pdf'),
  ('3846e077-16ed-48d3-abb4-08ff8cbfb3ae'::uuid, 'https://www.cambridgeinternational.org/Images/570012-june-2024-question-paper-31.pdf', 'mark-schemes/pmt/0625-paper-3-32--may-june-2024-v1-ms.pdf'),
  ('393664f9-789a-49ee-8432-43115f692298'::uuid, 'https://www.cambridgeinternational.org/Images/521350-june-2024-question-paper-11.pdf', 'https://www.cambridgeinternational.org/Images/521328-june-2024-mark-scheme-paper-11.pdf'),
  ('3adb7d4c-e0ba-401e-9b95-1914918fc0f7'::uuid, 'https://www.cambridgeinternational.org/Images/673639-june-2024-question-paper-41.pdf', 'mark-schemes/pmt/9618-paper-4-may-june-2024-v1-ms.pdf'),
  ('3de6d55d-bd97-4566-8871-177135d9e7c2'::uuid, 'https://www.cambridgeinternational.org/Images/567871-june-2024-question-paper-41.pdf', 'mark-schemes/pmt/9702-paper-4-may-june-2024-v1-ms.pdf'),
  ('40fb8d3e-426b-4535-a8d7-dfeddd658b4b'::uuid, 'https://www.cambridgeinternational.org/Images/569924-june-2024-question-paper-21.pdf', 'mark-schemes/e8a3838a-dd7c-42a9-a642-14b1c1454b3f.pdf'),
  ('4439c00e-8e00-433b-bd1b-cd3baecc2a76'::uuid, 'https://www.cambridgeinternational.org/Images/520512-june-2024-question-paper-21.pdf', 'https://www.cambridgeinternational.org/Images/520494-june-2024-mark-scheme-paper-21.pdf'),
  ('46456301-0c20-49dd-9405-6ae4f2f16848'::uuid, 'https://www.cambridgeinternational.org/Images/570010-june-2024-question-paper-11.pdf', 'mark-schemes/pmt/0625-paper-1-12--may-june-2024-v1-ms.pdf'),
  ('505935ff-1598-4cef-acc4-3e438bff05a4'::uuid, 'https://www.cambridgeinternational.org/Images/751747-2020-specimen-paper-1.pdf', 'mark-schemes/pmt/9709-paper-1-specimen-2020-ms.pdf'),
  ('50eb9ab7-b9e4-499f-9bd9-01da7a40c3bf'::uuid, 'https://www.cambridgeinternational.org/Images/751749-2020-specimen-paper-3.pdf', 'mark-schemes/pmt/9709-paper-3-specimen-2020-ms.pdf'),
  ('63381259-f49b-472a-b030-5b64937e5ee3'::uuid, 'https://www.cambridgeinternational.org/Images/671419-june-2024-question-paper-41.pdf', 'https://www.cambridgeinternational.org/Images/671413-june-2024-mark-scheme-paper-41.pdf'),
  ('64874f3f-f392-4f5b-9329-92a05c882106'::uuid, 'https://www.cambridgeinternational.org/Images/520650-june-2024-question-paper-11.pdf', 'mark-schemes/56873118-7f1f-4a41-880b-4811088a2b4c.pdf'),
  ('672ff53a-5c67-4705-8a47-918ebc615ef9'::uuid, 'https://www.cambridgeinternational.org/Images/751748-2020-specimen-paper-2.pdf', 'mark-schemes/pmt/9709-paper-2-specimen-2020-ms.pdf'),
  ('72d3ea19-5ce0-4695-aa27-575c840be1d9'::uuid, 'https://www.cambridgeinternational.org/Images/649822-june-2024-question-paper-41.pdf', 'https://www.cambridgeinternational.org/Images/649816-june-2024-mark-scheme-paper-41.pdf'),
  ('7489ccb1-23da-4e5f-bb48-afd60445b8a4'::uuid, 'https://www.cambridgeinternational.org/Images/520443-june-2024-question-paper-31.pdf', 'https://www.cambridgeinternational.org/Images/520431-june-2024-mark-scheme-paper-31.pdf'),
  ('76a36ea6-58a5-49d8-8bd5-b7606d41627c'::uuid, 'https://www.cambridgeinternational.org/Images/520511-june-2024-question-paper-11.pdf', 'https://www.cambridgeinternational.org/Images/520492-june-2024-mark-scheme-paper-11.pdf'),
  ('7784675b-6d9b-4d08-aeb9-ad12affebb21'::uuid, 'https://www.cambridgeinternational.org/Images/751269-2022-specimen-paper-4.pdf', 'mark-schemes/pmt/9702-paper-4-specimen-2022-ms.pdf'),
  ('7ae8fc84-cd84-405d-b84a-fb1e937b7a8b'::uuid, 'https://www.cambridgeinternational.org/Images/520441-june-2024-question-paper-11.pdf', 'https://www.cambridgeinternational.org/Images/520429-june-2024-mark-scheme-paper-11.pdf'),
  ('85c52820-e36a-4e8e-97f7-2d724c80f195'::uuid, 'https://www.cambridgeinternational.org/Images/673630-june-2024-question-paper-21.pdf', 'mark-schemes/e378608c-f652-4d0a-b75b-b75bf4bd5a53.pdf'),
  ('877275aa-abcd-4d8d-999c-c4e3dfd815b8'::uuid, 'https://www.cambridgeinternational.org/Images/671386-june-2024-question-paper-51.pdf', 'mark-schemes/94291933-f0a3-44cd-9999-75fbf56ed3ed.pdf'),
  ('8cde5990-e966-4b82-990b-77fb6c0af3ec'::uuid, 'https://www.cambridgeinternational.org/Images/595785-2023-specimen-paper-3.pdf', 'mark-schemes/pmt/0625-paper-3-32--specimen-2023-ms.pdf'),
  ('935c5751-3c0b-4995-8cb1-cb7ed5e172e1'::uuid, 'https://www.cambridgeinternational.org/Images/673630-june-2024-question-paper-21.pdf', 'mark-schemes/pmt/9618-paper-2-may-june-2024-v1-ms.pdf'),
  ('943e0e00-a6a4-4531-848b-f655b95dad9c'::uuid, 'https://www.cambridgeinternational.org/Images/520442-june-2024-question-paper-21.pdf', 'https://www.cambridgeinternational.org/Images/520430-june-2024-mark-scheme-paper-21.pdf'),
  ('97781907-b996-4737-a932-901ca51e74a6'::uuid, 'https://www.cambridgeinternational.org/Images/595784-2023-specimen-paper-2.pdf', 'mark-schemes/pmt/0625-paper-2-22--specimen-2023-ms.pdf'),
  ('98f58fd0-9d5b-471b-bd56-a720f027522d'::uuid, 'https://www.cambridgeinternational.org/Images/751262-2022-specimen-paper-1.pdf', 'mark-schemes/pmt/9702-paper-1-specimen-2022-ms.pdf'),
  ('a25a13d0-dd5b-4498-ace8-02c0b00687eb'::uuid, 'https://www.cambridgeinternational.org/Images/671420-june-2024-question-paper-51.pdf', 'https://www.cambridgeinternational.org/Images/671414-june-2024-mark-scheme-paper-51.pdf'),
  ('a2af74d0-c2df-4966-ab7c-5cfb0b9abf4f'::uuid, 'https://www.cambridgeinternational.org/Images/671385-june-2024-question-paper-41.pdf', 'mark-schemes/383216a3-0e37-49bf-8f87-0ad821e7ad5c.pdf'),
  ('ae53612d-b8a2-4fde-8633-e8ce86763ef1'::uuid, 'https://www.cambridgeinternational.org/Images/567870-june-2024-question-paper-11.pdf', 'mark-schemes/pmt/9702-paper-1-may-june-2024-v1-ms.pdf'),
  ('afb79053-972c-48a3-8306-61ef49fac83e'::uuid, 'https://www.cambridgeinternational.org/Images/521351-june-2024-question-paper-21.pdf', 'https://www.cambridgeinternational.org/Images/521329-june-2024-mark-scheme-paper-21.pdf'),
  ('b28df876-996d-4ad5-b8d6-5c39f1d8434f'::uuid, 'https://www.cambridgeinternational.org/Images/567746-june-2024-question-paper-31.pdf', 'mark-schemes/pmt/9709-paper-3-may-june-2024-v1-ms.pdf'),
  ('b52d97c8-7cf1-4c27-9341-2fd35b7c9e0e'::uuid, 'https://www.cambridgeinternational.org/Images/595788-2023-specimen-paper-5.pdf', 'mark-schemes/pmt/0625-paper-5-52--specimen-2023-ms.pdf'),
  ('b963f309-597c-4835-83e0-4648a9aaf300'::uuid, 'https://www.cambridgeinternational.org/Images/570011-june-2024-question-paper-21.pdf', 'mark-schemes/ab3bc6f2-8857-493d-a8bd-341644687cdb.pdf'),
  ('bc0e9316-3ae4-44f3-909d-fc9cb4cb6e45'::uuid, 'https://www.cambridgeinternational.org/Images/649823-june-2024-question-paper-51.pdf', 'https://www.cambridgeinternational.org/Images/649817-june-2024-mark-scheme-paper-51.pdf'),
  ('bf79a545-1b85-4021-853b-cee05c59cb40'::uuid, 'https://www.cambridgeinternational.org/Images/671421-june-2024-question-paper-61.pdf', 'https://www.cambridgeinternational.org/Images/671415-june-2024-mark-scheme-paper-61.pdf'),
  ('c01ed404-92f8-47ed-bc37-a70979d00e4a'::uuid, 'https://www.cambridgeinternational.org/Images/567872-june-2024-question-paper-51.pdf', 'mark-schemes/pmt/9702-paper-5-may-june-2024-v1-ms.pdf'),
  ('c463e676-d064-4930-9fef-6f3f5a6c78fc'::uuid, 'https://www.cambridgeinternational.org/Images/567869-june-2024-question-paper-31.pdf', 'mark-schemes/pmt/9702-paper-3-may-june-2024-v1-ms.pdf'),
  ('ca071e0b-b0b6-4948-9131-1720c7310885'::uuid, 'https://www.cambridgeinternational.org/Images/673637-june-2024-question-paper-31.pdf', 'mark-schemes/pmt/9618-paper-3-may-june-2024-v1-ms.pdf'),
  ('d23a87ef-ccc5-464f-ad45-775274dffe85'::uuid, 'https://www.cambridgeinternational.org/Images/595783-2023-specimen-paper-1.pdf', 'mark-schemes/pmt/0625-paper-1-12--specimen-2023-ms.pdf'),
  ('d2a9ee3c-6ec0-4e94-96f7-ddd4aad1e136'::uuid, 'https://www.cambridgeinternational.org/Images/520513-june-2024-question-paper-31.pdf', 'https://www.cambridgeinternational.org/Images/520495-june-2024-mark-scheme-paper-31.pdf'),
  ('dd6e78f1-08d4-4960-9e3b-d052f5a5e710'::uuid, 'https://www.cambridgeinternational.org/Images/567744-june-2024-question-paper-11.pdf', 'mark-schemes/pmt/9709-paper-1-may-june-2024-v1-ms.pdf'),
  ('df610d37-f8f5-4d57-8b1c-45bb9bce75f5'::uuid, 'https://www.cambridgeinternational.org/Images/520651-june-2024-question-paper-21.pdf', 'mark-schemes/897633a7-94ab-429e-82ea-3c4233d3c631.pdf'),
  ('e2075e40-9109-4e14-a936-45d73816c05b'::uuid, 'https://www.cambridgeinternational.org/Images/567868-june-2024-question-paper-21.pdf', 'mark-schemes/pmt/9702-paper-2-may-june-2024-v1-ms.pdf'),
  ('e7184753-5799-4ad9-855c-8b86921e88cf'::uuid, 'https://www.cambridgeinternational.org/Images/751263-2022-specimen-paper-2.pdf', 'mark-schemes/pmt/9702-paper-2-specimen-2022-ms.pdf'),
  ('ea9c0265-47b4-4489-a49c-f3dfa6e038be'::uuid, 'https://www.cambridgeinternational.org/Images/673639-june-2024-question-paper-41.pdf', 'mark-schemes/dfa2fb0d-b1d9-49db-ac38-f21cb95cbb0a.pdf'),
  ('eae40a88-0dea-44ef-9357-b78da244ed66'::uuid, 'https://www.cambridgeinternational.org/Images/671387-june-2024-question-paper-61.pdf', 'mark-schemes/71c38166-c8d3-4b0d-9b84-2b3ad2d06baa.pdf'),
  ('f3246057-832f-4035-b691-13ce0b6ae8b1'::uuid, 'https://www.cambridgeinternational.org/Images/673797-june-2024-question-paper-61.pdf', 'mark-schemes/pmt/9709-paper-6-may-june-2024-v1-ms.pdf'),
  ('faec27b7-ec4f-4546-9efb-7650e3f36dbd'::uuid, 'https://www.cambridgeinternational.org/Images/569923-june-2024-question-paper-11.pdf', 'mark-schemes/pmt/0580-paper-1-12--may-june-2024-v1-ms.pdf')
)
update public.past_papers p
   set official_paper_url = v.qp,
       mark_scheme_url = coalesce(p.mark_scheme_url, v.ms)
  from v
 where p.id = v.id;

commit;

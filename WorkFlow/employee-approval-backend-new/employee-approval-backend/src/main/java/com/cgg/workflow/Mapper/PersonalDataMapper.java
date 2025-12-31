package com.cgg.workflow.Mapper;

import com.cgg.workflow.dto.PersonalDataDTO;
import com.cgg.workflow.entity.PersonalData;

public class PersonalDataMapper {

    public static PersonalDataDTO toDTO(PersonalData entity) {
        if (entity == null) return null;

        PersonalDataDTO dto = new PersonalDataDTO();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setAadhaar(entity.getAadhaar());
        dto.setCaste(entity.getCaste());
        dto.setDob(entity.getDob());
        dto.setGender(entity.getGender());
        dto.setLanguage(entity.getLanguage());
        dto.setMobile(entity.getMobile());
        dto.setPhoto(entity.getPhoto());

        return dto;
    }

    public static PersonalData toEntity(PersonalDataDTO dto) {
        if (dto == null) return null;

        PersonalData entity = new PersonalData();
      //  entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setAadhaar(dto.getAadhaar());
        entity.setCaste(dto.getCaste());
        entity.setDob(dto.getDob());
        entity.setGender(dto.getGender());
        entity.setLanguage(dto.getLanguage());
        entity.setMobile(dto.getMobile());
       //entity.setPhoto(dto.getPhoto());

        return entity;
    }
}

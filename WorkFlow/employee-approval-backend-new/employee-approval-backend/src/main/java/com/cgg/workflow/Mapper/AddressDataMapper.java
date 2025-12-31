package com.cgg.workflow.Mapper;

import com.cgg.workflow.dto.AddressDataDTO;
import com.cgg.workflow.entity.AddressData;

public class AddressDataMapper {

    public static AddressDataDTO toDTO(AddressData entity) {
        if (entity == null) return null;

        AddressDataDTO dto = new AddressDataDTO();
        dto.setId(entity.getId());
        dto.setVillage(entity.getVillage());
        dto.setBlock(entity.getBlock());
        dto.setDistrict(entity.getDistrict());
        dto.setPinCode(entity.getPinCode());

        return dto;
    }

    public static AddressData toEntity(AddressDataDTO dto) {
        if (dto == null) return null;

        AddressData entity = new AddressData();
      //  entity.setId(dto.getId());
        entity.setVillage(dto.getVillage());
        entity.setBlock(dto.getBlock());
        entity.setDistrict(dto.getDistrict());
        entity.setPinCode(dto.getPinCode());

        return entity;
    }
}

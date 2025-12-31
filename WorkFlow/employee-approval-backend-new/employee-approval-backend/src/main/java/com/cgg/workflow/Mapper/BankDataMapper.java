package com.cgg.workflow.Mapper;

import com.cgg.workflow.dto.BankDataDTO;
import com.cgg.workflow.entity.BankData;

public class BankDataMapper {

    public static BankDataDTO toDTO(BankData entity) {
        if (entity == null) return null;

        BankDataDTO dto = new BankDataDTO();
        dto.setId(entity.getId());
        dto.setBankName(entity.getBankName());
        dto.setAccountNumber(entity.getAccountNumber());
        dto.setBranch(entity.getBranch());
        dto.setIfscCode(entity.getIfscCode());

        return dto;
    }

    public static BankData toEntity(BankDataDTO dto) {
        if (dto == null) return null;

        BankData entity = new BankData();
      //  entity.setId(dto.getId());
        entity.setBankName(dto.getBankName());
        entity.setAccountNumber(dto.getAccountNumber());
        entity.setBranch(dto.getBranch());
        entity.setIfscCode(dto.getIfscCode());

        return entity;
    }
}
